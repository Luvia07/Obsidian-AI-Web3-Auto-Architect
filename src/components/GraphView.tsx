/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Node, Link } from '../data/vault';

interface GraphViewProps {
  data: { nodes: Node[]; links: Link[] };
  onNodeClick: (node: Node) => void;
}

export default function GraphView({ data, onNodeClick }: GraphViewProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const g = svg.append('g');

    // Zoom setup
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    const simulation = d3.forceSimulation<any>(data.nodes)
      .force('link', d3.forceLink<any, any>(data.links).id((d) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(50));

    const link = g.append('g')
      .attr('stroke', '#27272a')
      .attr('stroke-opacity', 0.8)
      .selectAll('line')
      .data(data.links)
      .join('line')
      .attr('stroke-width', 1);

    const node = g.append('g')
      .selectAll('g')
      .data(data.nodes)
      .join('g')
      .attr('class', 'cursor-pointer')
      .on('click', (_event, d) => onNodeClick(d))
      .call(drag(simulation) as any);

    node.append('circle')
      .attr('r', (d: any) => d.category === 'core' ? 6 : 4)
      .attr('fill', (d: any) => {
        switch (d.category) {
          case 'core': return '#A855F7';
          case 'web3': return '#3B82F6';
          case 'ai': return '#8b5cf6';
          case 'daily': return '#10B981';
          default: return '#52525b';
        }
      })
      .attr('stroke', '#0A0A0B')
      .attr('stroke-width', 2);

    node.append('text')
      .text((d: any) => d.label)
      .attr('x', 10)
      .attr('y', 4)
      .attr('fill', '#71717a')
      .style('font-size', '10px')
      .style('font-family', 'JetBrains Mono, monospace')
      .style('font-weight', '500')
      .style('pointer-events', 'none');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    function drag(simulation: any) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }

      return d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
    }

    return () => simulation.stop();
  }, [data, onNodeClick]);

  return (
    <div id="graph-container" className="w-full h-full bg-[#0A0A0B] bg-[linear-gradient(to_right,#1f1f1f_0.5px,transparent_0.5px),linear-gradient(to_bottom,#1f1f1f_0.5px,transparent_0.5px)] bg-[size:40px_40px] overflow-hidden relative border border-zinc-800/50">
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
}

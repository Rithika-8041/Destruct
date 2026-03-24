import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const CATEGORY_COLORS = {
  sleep: '#4F7CFF',
  food: '#FF6B6B',
  movement: '#FFB347',
  mind: '#B39DFF',
  vices: '#FF8FAB',
};

export default function HabitGraph({ data, keystoneHabit }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data || !svgRef.current) return;

    const container = svgRef.current.parentElement;
    const width = container.clientWidth;
    const height = 480;

    d3.select(svgRef.current).selectAll('*').remove();
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    // Arrow markers
    svg.append('defs').append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 22)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', '#D4DCFF');

    const nodes = data.nodes.map(n => ({ ...n }));
    const links = data.links.map(l => ({ ...l }));

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id(d => d.id).strength(0.3).distance(90))
      .force('charge', d3.forceManyBody().strength(-220))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(35));

    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', '#D4DCFF')
      .attr('stroke-width', 1.5)
      .attr('marker-end', 'url(#arrow)')
      .attr('opacity', 0.7);

    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .style('cursor', 'pointer')
      .call(d3.drag()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x; d.fy = d.y;
        })
        .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null; d.fy = null;
        })
      );

    // Pulse ring for keystone
    node.filter(d => d.id === keystoneHabit || d.id.toLowerCase().includes(keystoneHabit?.toLowerCase()?.split(' ')[0] || ''))
      .append('circle')
      .attr('r', d => 16 + (d.severity || 5) * 2)
      .attr('fill', 'none')
      .attr('stroke', '#4F7CFF')
      .attr('stroke-width', 2.5)
      .attr('opacity', 0.5)
      .style('animation', 'pulse-ring 1.5s ease-out infinite');

    // Node circles
    node.append('circle')
      .attr('r', d => {
        const isKeystone = d.id === keystoneHabit || d.id.toLowerCase().includes(keystoneHabit?.toLowerCase()?.split(' ')[0] || '');
        return isKeystone ? (14 + (d.severity || 5) * 2.2) : (12 + (d.severity || 5) * 1.8);
      })
      .attr('fill', d => CATEGORY_COLORS[d.category] || '#4F7CFF')
      .attr('stroke', 'white')
      .attr('stroke-width', 2.5)
      .style('filter', 'drop-shadow(0 2px 8px rgba(0,0,0,0.12))')
      .on('mouseover', function(event, d) {
        d3.select(this).attr('stroke-width', 4);
        tooltip.style('opacity', 1)
          .html(`
            <div style="font-family: DM Sans, sans-serif; font-size: 13px; font-weight: 600; color: #1A1F36; margin-bottom: 4px">${d.id}</div>
            <div style="font-family: JetBrains Mono, monospace; font-size: 11px; color: #6B7A99">Severity: ${d.severity}/10</div>
            <div style="font-family: JetBrains Mono, monospace; font-size: 11px; color: ${CATEGORY_COLORS[d.category] || '#4F7CFF'}">${d.category}</div>
          `)
          .style('left', (event.pageX + 12) + 'px')
          .style('top', (event.pageY - 20) + 'px');
      })
      .on('mousemove', function(event) {
        tooltip.style('left', (event.pageX + 12) + 'px').style('top', (event.pageY - 20) + 'px');
      })
      .on('mouseout', function() {
        d3.select(this).attr('stroke-width', 2.5);
        tooltip.style('opacity', 0);
      });

    // Star for keystone
    node.filter(d => d.id === keystoneHabit || d.id.toLowerCase().includes(keystoneHabit?.toLowerCase()?.split(' ')[0] || ''))
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', d => -(16 + (d.severity || 5) * 2.2) - 6)
      .attr('font-size', '16px')
      .text('⭐');

    // Node labels
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('y', d => (12 + (d.severity || 5) * 1.8) + 14)
      .attr('font-family', 'DM Sans, sans-serif')
      .attr('font-size', '10px')
      .attr('fill', '#1A1F36')
      .text(d => d.id.length > 16 ? d.id.slice(0, 14) + '…' : d.id);

    simulation.on('tick', () => {
      link
        .attr('x1', d => d.source.x).attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
      node.attr('transform', d => `translate(${
        Math.max(30, Math.min(width - 30, d.x))},${
        Math.max(30, Math.min(height - 30, d.y))})`);
    });

    // Stop sim after 3s
    setTimeout(() => simulation.stop(), 3000);

    // Tooltip
    const tooltip = d3.select('body').append('div')
      .style('position', 'fixed')
      .style('background', 'white')
      .style('border-radius', '8px')
      .style('padding', '10px 14px')
      .style('box-shadow', '0 4px 20px rgba(0,0,0,0.12)')
      .style('pointer-events', 'none')
      .style('opacity', 0)
      .style('z-index', 9999)
      .style('transition', 'opacity 0.15s')
      .style('border', '1px solid rgba(99,137,255,0.15)');

    return () => {
      simulation.stop();
      tooltip.remove();
    };
  }, [data, keystoneHabit]);

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '24px',
      boxShadow: '0 2px 16px rgba(79,124,255,0.07), 0 1px 4px rgba(0,0,0,0.04)',
      border: '1px solid rgba(99,137,255,0.15)',
    }}>
      <div style={{ marginBottom: '16px' }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px',
          color: '#6B7A99',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          HABIT DEPENDENCY MAP
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#A0AABF', marginTop: '4px' }}>
          Your personal destruction network
        </div>
      </div>

      <svg ref={svgRef} style={{ width: '100%', height: '480px', display: 'block' }} />

      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px' }}>
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: color }} />
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', color: '#6B7A99', textTransform: 'capitalize' }}>
              {cat}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

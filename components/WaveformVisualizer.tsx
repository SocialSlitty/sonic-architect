
import React, { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';

interface WaveformVisualizerProps {
  audioUrl: string | null;
  isPlaying: boolean;
}

const BAR_COUNT = 60;
const HEIGHT = 120;
const ANIMATION_INTERVAL = 200;

const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({ audioUrl, isPlaying }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Initialize the chart
  useEffect(() => {
    if (!containerRef.current || !svgRef.current) return;

    // Clear previous
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = containerRef.current.clientWidth;

    svg
      .attr('width', width)
      .attr('height', HEIGHT);

    const barWidth = (width / BAR_COUNT) - 2;
    // Initial data: either random or zero. Let's start random like before.
    const data = Array.from({ length: BAR_COUNT }, () => Math.random() * HEIGHT);

    // Scale data to height
    const scaledData = initialData.map(v => v * height);

    svgSelection.selectAll('rect')
      .data(scaledData)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', (d, i) => i * (barWidth + 2))
      .attr('y', d => (HEIGHT - d) / 2)
      .attr('width', barWidth)
      .attr('height', d => d)
      .attr('fill', '#3b82f6')
      .attr('opacity', 0.6)
      .attr('rx', 2);

  }, [audioUrl]); // Re-initialize only when audio changes or window resizes (not handled here, but okay)

  // Handle animation separately
  useEffect(() => {
    if (!isPlaying || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    let animationFrameId: number;
    let lastUpdate = 0;

    const animate = (timestamp: number) => {
      if (timestamp - lastUpdate > ANIMATION_INTERVAL) {
        // Generate new data
        const data = Array.from({ length: BAR_COUNT }, () => Math.random() * HEIGHT);

        // Update visualization efficiently using data binding
        svg.selectAll('.bar')
          .data(data)
          .transition()
          .duration(ANIMATION_INTERVAL)
          .ease(d3.easeLinear)
          .attr('height', d => d)
          .attr('y', d => (HEIGHT - d) / 2);

        lastUpdate = timestamp;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      // Stop transitions immediately when pausing/unmounting
      if (svgRef.current) {
        d3.select(svgRef.current).selectAll('.bar').interrupt();
      }
    };
  }, [isPlaying]);

  return (
    <div ref={containerRef} className="w-full h-32 bg-zinc-900/50 rounded-lg flex items-center justify-center border border-zinc-800 relative overflow-hidden">
      <svg ref={svgRef} className="z-10"></svg>
      {!audioUrl && <div className="text-zinc-500 text-sm">No audio loaded</div>}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 to-transparent pointer-events-none"></div>
    </div>
  );
});

export default WaveformVisualizer;

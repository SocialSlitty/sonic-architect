
import React, { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';

interface WaveformVisualizerProps {
  audioUrl: string | null;
  isPlaying: boolean;
}

const WaveformVisualizer: React.FC<WaveformVisualizerProps> = React.memo(({ audioUrl, isPlaying }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const VISUALIZER_HEIGHT = 120;
  const BAR_COUNT = 60;

  useEffect(() => {
    if (!containerRef.current || !svgRef.current) return;

    // Clear previous elements only when audioUrl changes (or on mount)
    const svgSelection = d3.select(svgRef.current);
    svgSelection.selectAll('*').remove();

    const width = containerRef.current.clientWidth;
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', VISUALIZER_HEIGHT);

    // Placeholder visualization
    const barWidth = (width / BAR_COUNT) - 2;
    const data = Array.from({ length: BAR_COUNT }, () => Math.random() * VISUALIZER_HEIGHT);

    // Scale data to height
    const scaledData = initialData.map(v => v * height);

    svgSelection.selectAll('rect')
      .data(scaledData)
      .enter()
      .append('rect')
      .attr('x', (d, i) => i * (barWidth + 2))
      .attr('y', d => (VISUALIZER_HEIGHT - d) / 2)
      .attr('width', barWidth)
      .attr('height', d => d)
      .attr('fill', '#3b82f6')
      .attr('opacity', 0.6)
      .attr('rx', 2);
  }, [audioUrl]);

  useEffect(() => {
    if (!isPlaying || !svgRef.current) return;

    const svg = d3.select(svgRef.current);

    const animate = () => {
      // Generate new data for each frame to avoid DOM reading
      const data = Array.from({ length: BAR_COUNT }, () => Math.random() * VISUALIZER_HEIGHT);

      svg.selectAll('rect')
        .data(data)
        .transition()
        .duration(200)
        .attr('height', d => d)
        .attr('y', d => (VISUALIZER_HEIGHT - d) / 2);
    };
    const interval = setInterval(animate, 200);
    return () => clearInterval(interval);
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

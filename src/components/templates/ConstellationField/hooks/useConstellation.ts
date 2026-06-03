import { useRef, useState, useEffect, useCallback } from 'react';
import { INITIAL_PAN_X, INITIAL_PAN_Y, MIN_ZOOM, MAX_ZOOM, CLUSTERS, INITIAL_ZOOM, WHEEL_ZOOM_SPEED } from '../constants';
import type { ViewportState } from '../types';

export function useConstellation(isPreview = false) {
  const [viewport, setViewport] = useState<ViewportState>({
    panX: INITIAL_PAN_X,
    panY: INITIAL_PAN_Y,
    zoom: isPreview ? 0.5 : 0.15 // Intro animation starts at 0.15
  });

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  
  // Ref for mutable access in handlers without re-rendering them
  const viewportRef = useRef(viewport);
  useEffect(() => {
    viewportRef.current = viewport;
  }, [viewport]);

  const [isReady, setIsReady] = useState(isPreview);

  // Initial intro animation
  useEffect(() => {
    if (isPreview) return;

    let startTime: number | null = null;
    let animationFrameId: number;
    
    // Animation target: zoom 1.0, centered on identity cluster
    // Center viewport = - (targetX * zoom - windowW/2)
    // Wait for window to be available
    const windowW = window.innerWidth;
    const windowH = window.innerHeight;
    
    const targetZoom = INITIAL_ZOOM;
    const targetPanX = -(CLUSTERS.identity.x * targetZoom - windowW / 2);
    const targetPanY = -(CLUSTERS.identity.y * targetZoom - windowH / 2);
    
    const initialZoom = 0.15;
    const initialPanX = -(2000 * initialZoom - windowW / 2); // Center of world
    const initialPanY = -(1500 * initialZoom - windowH / 2);
    
    queueMicrotask(() => setViewport({ panX: initialPanX, panY: initialPanY, zoom: initialZoom }));

    // easeInOutCubic
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      // Delay 600ms, then 1800ms animation
      if (elapsed < 600) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }
      
      const progress = Math.min((elapsed - 600) / 1800, 1);
      const eased = easeInOutCubic(progress);
      
      setViewport({
        zoom: initialZoom + (targetZoom - initialZoom) * eased,
        panX: initialPanX + (targetPanX - initialPanX) * eased,
        panY: initialPanY + (targetPanY - initialPanY) * eased,
      });
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setIsReady(true);
      }
    };
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPreview]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (isPreview) return;
    // Don't drag if clicking a button or link
    if ((e.target as HTMLElement).closest('button, a, .detail-card')) return;
    
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    panStart.current = { x: viewportRef.current.panX, y: viewportRef.current.panY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [isPreview]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging || isPreview) return;
    
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    
    setViewport({
      ...viewportRef.current,
      panX: panStart.current.x + dx,
      panY: panStart.current.y + dy
    });
  }, [isDragging, isPreview]);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!isDragging || isPreview) return;
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  }, [isDragging, isPreview]);

  const onWheel = useCallback((e: WheelEvent) => {
    if (isPreview) return;
    e.preventDefault();
    
    const v = viewportRef.current;
    
    // Determine zoom change
    const deltaZoom = e.deltaY * -WHEEL_ZOOM_SPEED;
    let newZoom = v.zoom + deltaZoom;
    newZoom = Math.min(Math.max(newZoom, MIN_ZOOM), MAX_ZOOM);
    
    // Zoom toward cursor
    // World coordinate under cursor should remain the same
    // screenX = worldX * zoom + panX  => worldX = (screenX - panX) / zoom
    const cursorX = e.clientX;
    const cursorY = e.clientY;
    
    const worldX = (cursorX - v.panX) / v.zoom;
    const worldY = (cursorY - v.panY) / v.zoom;
    
    const newPanX = cursorX - worldX * newZoom;
    const newPanY = cursorY - worldY * newZoom;
    
    setViewport({
      zoom: newZoom,
      panX: newPanX,
      panY: newPanY
    });
  }, [isPreview]);

  const setPanZoom = useCallback((panX: number, panY: number, zoom?: number) => {
    if (isPreview) return;
    setViewport(prev => ({
      panX,
      panY,
      zoom: zoom !== undefined ? zoom : prev.zoom
    }));
  }, [isPreview]);

  const resetView = useCallback(() => {
    if (isPreview) return;
    const windowW = window.innerWidth;
    const windowH = window.innerHeight;
    const targetZoom = INITIAL_ZOOM;
    const targetPanX = -(CLUSTERS.identity.x * targetZoom - windowW / 2);
    const targetPanY = -(CLUSTERS.identity.y * targetZoom - windowH / 2);
    setViewport({
      zoom: targetZoom,
      panX: targetPanX,
      panY: targetPanY
    });
  }, [isPreview]);

  // Attach wheel listener non-passively
  useEffect(() => {
    const root = document.getElementById('constellation-root');
    if (!root) return;
    
    const handleWheel = (e: WheelEvent) => onWheel(e);
    root.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => root.removeEventListener('wheel', handleWheel);
  }, [onWheel]);

  return {
    viewport,
    isDragging,
    isReady,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    setPanZoom,
    resetView
  };
}

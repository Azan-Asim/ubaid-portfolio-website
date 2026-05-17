export interface TiltConfig {
  maxTilt: number;
  scale: number;
  perspective: number;
}

export const calculateTilt = (
  clientX: number,
  clientY: number,
  elementRect: DOMRect,
  config: TiltConfig = { maxTilt: 25, scale: 1.05, perspective: 1000 }
) => {
  const { left, top, width, height } = elementRect;
  
  // Get the element center
  const centerX = left + width / 2;
  const centerY = top + height / 2;
  
  // Calculate the distance from center
  const distX = (clientX - centerX) / (width / 2);
  const distY = (clientY - centerY) / (height / 2);
  
  // Calculate rotation
  const rotateX = distY * config.maxTilt;
  const rotateY = -distX * config.maxTilt;
  
  return {
    rotateX,
    rotateY,
    scale: config.scale,
    perspective: config.perspective,
  };
};

export const getTiltTransform = (tilt: ReturnType<typeof calculateTilt>) => {
  return `
    perspective(${tilt.perspective}px)
    rotateX(${tilt.rotateX}deg)
    rotateY(${tilt.rotateY}deg)
    scale(${tilt.scale})
  `;
};

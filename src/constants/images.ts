/**
 * Image paths under /public/images/
 * JPG slots fall back to prototype PNGs until real photos are added.
 */
export const IMAGES = {
  hero: "/images/hero/hero.png",
  product: "/images/product/device.png",
  sms: "/images/sms/screenshot.jpg",
  og: "/images/og/og-image.png",
  prototype: {
    componentsDark: "/images/prototype/components-blueprint-dark.png",
    emergencyButton: "/images/prototype/emergency-button-mechanical.png",
    circuitWiring: "/images/prototype/circuit-wiring.png",
    systemBlueprint: "/images/prototype/system-blueprint.png",
    componentDimensions: "/images/prototype/component-dimensions.png",
  },
} as const;

export type ImageKey = keyof typeof IMAGES;

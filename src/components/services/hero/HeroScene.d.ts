export class HeroScene {
 constructor(canvas: HTMLCanvasElement, opts?: { mobile?: boolean; reducedMotion?: boolean; quality?: { ao?: boolean; shadows?: boolean; dprCap?: number; bodies?: number } });
 ready: boolean;
 visible: boolean;
 init(logoUrl: string): Promise<void>;
 resize(width: number, height: number): void;
 setPanel(rect: { top: number; right: number; bottom: number; left: number }, bleed: number): void;
 setProgress(progress: number): void;
 setPointer(x: number, y: number, inside: boolean): void;
 update(dt: number): void;
 // Disposal is managed by the host using the underlying Three.js resources.
 renderer?: any;
 scene?: any;
 paint?: any;
 post?: any;
}

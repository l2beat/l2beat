import { PARTICLE_OPACITY } from './utils/drawParticles'
import { toSvgPath } from './utils/getConnectionPath'
import type { ParticleFlow } from './utils/useParticleFlows'

interface Props {
  flows: ParticleFlow[]
  particleRadius: number
}

/**
 * Renders animated dots flowing along each connection path, until a worker
 * takes over (see useParticleCanvas) or where none can.
 *
 * Only <animateMotion> is used — no SMIL animation of a CSS property such as
 * opacity. Those are applied through style per element per sample, and when
 * the graph sits inside a CSS size container (the home card) every one of
 * those style updates forces a layout, so hundreds of particles meant
 * thousands of layouts per frame. Instead, particles are hidden by position:
 * the path is relative to the source and the flow group is translated there,
 * so a particle that hasn't started yet sits at the source bubble's center
 * and an idle one holds at the path end, the destination bubble's center.
 * ChainBubblesLayer covers those endpoints behind each icon.
 *
 * Browsers don't reliably apply `begin`/`dur` changes to an animation that is
 * already running (Chrome and Safari keep the old `begin` when the new one is
 * earlier, but take the new `dur`), so updating particles in place — e.g.
 * after a data refetch — leaves some of them bunched together. Each flow
 * group is therefore keyed by its timing, so any change remounts it with
 * fresh animations, and the start offset is derived from the flow itself so
 * that unrelated re-renders don't touch the timing at all.
 */
export function ParticleLayer({ flows, particleRadius }: Props) {
  return (
    <g pointerEvents="none" aria-hidden="true">
      {flows.map((flow) => (
        <g
          key={flow.key}
          opacity={flow.opacity}
          transform={`translate(${flow.x} ${flow.y})`}
        >
          {flow.begins.map((begin, i) => (
            <circle
              key={i}
              r={particleRadius}
              fill={flow.color}
              opacity={PARTICLE_OPACITY}
            >
              <animateMotion
                path={toSvgPath(flow.curve)}
                dur={`${flow.cycleDuration}s`}
                keyPoints="0;1;1"
                keyTimes={`0;${flow.travelShare};1`}
                calcMode="linear"
                begin={`${begin}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>
      ))}
    </g>
  )
}

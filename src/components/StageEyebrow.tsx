import { STAGE_BY_ID, StageId, useOrbitalStage } from '../context/OrbitalStageContext';

export interface StageEyebrowProps {
  stageId: StageId;
  className?: string;
}

export function StageEyebrow({ stageId, className = 'mb-4' }: StageEyebrowProps) {
  const { activeStage } = useOrbitalStage();
  const stage = STAGE_BY_ID[stageId];
  const isActive = activeStage === stage.stageIndex;

  return (
    <p
      data-stage-eyebrow={stage.id}
      data-stage-active={isActive ? 'true' : 'false'}
      className={`stage-eyebrow ${isActive ? 'stage-eyebrow-active' : ''} ${className}`}
    >
      <span>{stage.eyebrow}</span>
    </p>
  );
}

import { shotFor } from '../engine/shots';
import { ColorDemo } from './ColorDemo';
import { COLOR_SPECS } from './colorSpecs';
import { EditDemo } from './EditDemo';
import { EDIT_SPECS } from './editSpecs';
import { TimeDemo } from './TimeDemo';
import { TIME_SPECS } from './timeSpecs';
import { Viewfinder } from './Viewfinder';

/** The live illustration of a technique, depending on its kind. */
export function Preview({ id, slate }: { id: string; slate?: string }) {
  const shot = shotFor(id);
  if (shot) return <Viewfinder shot={shot} slate={slate} />;
  const edit = EDIT_SPECS[id];
  if (edit) return <EditDemo spec={edit} />;
  const time = TIME_SPECS[id];
  if (time) return <TimeDemo spec={time} />;
  const color = COLOR_SPECS[id];
  if (color) return <ColorDemo spec={color} />;
  return null;
}

export const hasPreview = (id: string) => !!(shotFor(id) || EDIT_SPECS[id] || TIME_SPECS[id] || COLOR_SPECS[id]);

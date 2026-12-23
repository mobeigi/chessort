import { DrawShape } from '@lichess-org/chessground/draw';
import { Key, Color } from '@lichess-org/chessground/types';

export interface ChessGroundBoardProps {
  fen: string;
  lastMove: Key[];
  turnColor: Color;
  orientation: Color;
  shapes?: DrawShape[];
  onShapesChanged?: (shapes: DrawShape[]) => void;
}

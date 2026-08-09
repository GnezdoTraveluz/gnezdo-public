export type MobileRangeSelection = {
    phase: 'idle';
    startMs: null;
    endMs: null;
} | {
    phase: 'start-selected';
    startMs: number;
    endMs: null;
};
export interface CompletedMobileRange {
    startMs: number;
    endMs: number;
}
export interface MobileRangeSelectionResult {
    state: MobileRangeSelection;
    completed?: CompletedMobileRange;
}
const IDLE_SELECTION: MobileRangeSelection = { phase: 'idle', startMs: null, endMs: null };
export function selectMobileRange(current: MobileRangeSelection, dateMs: number): MobileRangeSelectionResult {
    throw new Error("public-skeleton: not implemented");
}
export function cancelMobileRange(_current: MobileRangeSelection): MobileRangeSelection {
    throw new Error("public-skeleton: not implemented");
}
export const initialMobileRangeSelection: MobileRangeSelection = IDLE_SELECTION;

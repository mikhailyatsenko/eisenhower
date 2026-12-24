/** The id of the "Task matrix" group, there in both views */
export const MATRIX_GROUP_ID = 'task-matrix';

/** Puts the focus on the matrix as a whole, leaving the page where it is */
export const focusMatrix = () =>
  document.getElementById(MATRIX_GROUP_ID)?.focus({ preventScroll: true });

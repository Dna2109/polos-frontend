import * as mpPose from '@mediapipe/pose';

// Forzamos a que 'Pose' sea un export exportable de forma individual
export const Pose = mpPose.Pose || window.Pose;
export default mpPose;
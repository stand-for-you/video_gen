// STORY SLOT: the main camera habit for this video's look kit. Never reuse the camera habit of the last 3 videos.
// 'push' (kit j), 'pull' (kit k), 'rise' (kit l), 'orbit' (demo l2), 'truck' (kits i and Earwig), 'still'. A scene may override with cm.
// All moves are continuous and eased (Player.camOf).
export const CAMERA: 'push' | 'pull' | 'truck' | 'rise' | 'still' | 'orbit' = 'orbit';

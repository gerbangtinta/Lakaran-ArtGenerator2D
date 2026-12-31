/**
 * The compose feature's public surface. Other folders import from here, never from its internals.
 */
export { createStore, DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH, initialState, NO_ASSETS, type ComposeState, type Store, } from './store';
export { clampUnsolicitedZoom, findZoomDrift, type ClampZoomOptions, type ZoomDriftFinding, type ZoomDriftKind, type ZoomGuardOptions, } from './guard';
export { createSourceNode, SOURCE_KINDS, type SourceKind } from './sources';
export { autoLayout, nodeCardHeight } from './layout';
export { MODEL_NODE_DEFS } from './defs';
export { demoGraph } from './demo';
export { addAsset, addCard, addLayer, addLook, addMotion, addAudioClip, addVideoClip, addWater, applyGraphRevision, clearMotion, connectNodes, disconnectNodes, loadDemo, loadDocument, markSaved, moveClip, moveNode, placePicture, purgeGraph, removeAsset, removeClip, removeLayer, removeNode, renameLayer, replaceGraph, seedDemo, selectLayer, selectNode, setBackend, setLayerParam, setMessage, setName, setNodeText, setSourceParam, setTime, sortGraph, standsInLine, takeOut, trimClip, updateAsset, } from './actions';
export { assetRows, audioRows, audioSamples, documentOf, isDirty, layerRows, plan, planAt, selectedNode, selectedSource, selectedSources, snapshotOf, videoRows, type AssetRow, type ClipRow, type LayerRow, } from './selectors';
export { addPaint, addPaintLayer, drawHere, drawingRows, goToDrawing, holdDrawing, newDrawing, paintedLayer, paintOf, placeOn, removeDrawing, setDrawing, setOnion, type Painted, type PaintPlace, } from './paint';
export { addBone, addGoal, addMovement, addWarp, canBePosed, handlesAt, keyPose, layBones, pullHandle, type BoneHandle, type Grip, type Handles, type PointHandle, } from './rig';
export { addMouth, duplicateMouthPreset, followFace, syncMouths, syncStoreMouths } from './mouth';
export { addSilhouetteCharacter, addToFigure, drawingOf, makeSilhouette, setGroupPicture, type FigureNode } from './figure';
export { arrangeFolded, foldGraph, groupFigures, groupSettings, membersOf, removeGroup, ungroup, type FoldedGraph, type GroupSetting } from './group';
export { GROUP_TYPE } from './group-def';
export { purgedGraph } from './purge';
export { cuttableOf, madeOf, putBack, type Box as CutBox, type CutPicture, type CutPiece, type Cuttable } from './cut';
export { addSheetEnclosedPoint, commitSheetAnimation, createSheetCutRecipe, setSheetFrameOrder, type SheetCutRecipe, type SheetFrameAsset, } from './sheet-anim';
export { commitCutoutRig, createCutoutDraft, JOINT_LIMITS, joinDraftParts, moveDraftJoint, redrawDraftPartOutline, renameDraftPart, reorderDraftPart, splitDraftPart, type CommittedRig, type CutoutDraft, } from './autorig';

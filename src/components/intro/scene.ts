import {
  BufferAttribute,
  Color,
  DoubleSide,
  Euler,
  InstancedBufferAttribute,
  InstancedMesh,
  Mesh,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { leafFragment, leafVertex, plasticFragment, plasticVertex } from './studio'

const { sin, cos, PI, pow } = Math
const tau = 2 * PI
export const duration = 11.5
export function ease(start: number, end: number, t: number) {
  const f = Math.min(1, Math.max(0, (t - start) / (end - start)))
  return f * f * (3 - 2 * f)
}

const axes = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)]
// Quarter-turns are always applied to the *current* layer, including previous moves.
const turns = [
  [
    [1, 1, 1],
    [0, 1, -1],
    [2, 1, 1],
    [1, -1, -1],
    [0, -1, 1],
    [2, 1, -1],
  ],
  [
    [0, 1, -1],
    [1, -1, 1],
    [2, -1, 1],
    [0, -1, -1],
    [1, 1, -1],
    [2, 1, 1],
  ],
  [
    [2, 1, 1],
    [1, 1, -1],
    [0, 1, 1],
    [1, -1, 1],
    [2, -1, -1],
    [0, -1, -1],
  ],
]
const layout = [
  // x, y, z, width, pitch, yaw, roll, palette rotation
  [-2.66, 1.78, -0.84, 1.86, 0.58, -0.7, -0.36, 4],
  [2.84, 1.57, -0.52, 2.04, 0.38, -0.62, 0.24, 2],
  [-0.22, -1.1, 0.52, 2.94, 0.38, -0.68, -0.1, 0],
]
// Color codes: blue, green, white, yellow, red, orange. Bottom to top.
const mosaic = [
  '304341035',
  '042314131',
  '411423234',
  '241034154',
  '140403345',
  '324233214',
  '303302243',
  '010143420',
  '205203205',
]

function createCubes(scene: Scene, flatness: { value: number }) {
  const geometry = new RoundedBoxGeometry(0.986, 0.986, 0.986, 2, 0.073)
  const faces = new Float32Array(geometry.attributes.position.count * 3)
  geometry.groups.forEach(({ start, count }, f) => {
    for (let i = start; i < start + count; i++) faces[i * 3 + Math.floor(f / 2)] = f % 2 ? -1 : 1
  })
  geometry.setAttribute('face', new BufferAttribute(faces, 3))
  const forming = { value: 0 }
  const material = new ShaderMaterial({
    vertexShader: plasticVertex,
    fragmentShader: plasticFragment,
    uniforms: { flatness, forming },
  })
  const cubes = new InstancedMesh(geometry, material, 81)
  cubes.frustumCulled = false
  const colors: number[] = []
  const pieces = Array.from({ length: 81 }, (_, i) => {
    const cube = Math.floor(i / 27)
    const home = new Vector3((i % 3) - 1, (Math.floor(i / 3) % 3) - 1, (Math.floor(i / 9) % 3) - 1)
    const row = (Math.floor(i / 3) % 3) + [6, 3, 0][cube]
    const col = ((i % 3) + (Math.floor(i / 9) % 3) * 3 + 4) % 9
    colors.push(Number(mosaic[row][col]))
    cubes.setColorAt(i, new Color(layout[cube][7], 0, 0))
    const states = [{ position: home, rotation: new Quaternion() }]
    const moves = turns[cube].map(([axis, layer, sign]) => {
      const last = states[states.length - 1]
      const angle = Math.round(last.position.getComponent(axis)) === layer ? (sign * PI) / 2 : 0
      const delta = new Quaternion().setFromAxisAngle(axes[axis], angle)
      states.push({
        position: last.position.clone().applyQuaternion(delta).round(),
        rotation: last.rotation.clone().premultiply(delta),
      })
      return { angle, axis: axes[axis] }
    })
    return { cube, home, states, moves, row, col }
  })
  geometry.setAttribute(
    'home',
    new InstancedBufferAttribute(new Float32Array(pieces.flatMap((p) => p.home.toArray())), 3),
  )
  geometry.setAttribute('kernel', new InstancedBufferAttribute(new Float32Array(colors), 1))
  scene.add(cubes)
  const obj = new Object3D(),
    target = new Quaternion(),
    pivot = new Quaternion()
  const spin = [
    new Quaternion().setFromAxisAngle(axes[0], PI),
    new Quaternion().setFromAxisAngle(axes[2], PI),
    new Quaternion(),
  ]
  const base = layout.map(() => new Quaternion())
  const center = layout.map(() => new Vector3())
  const angles = new Euler()
  const dest = new Vector3()
  function pose(t: number) {
    const lift = ease(0.32, 2.4, t)
    const gather = ease(3.72, 6.36, t)
    forming.value = ease(4.6, 5.45, t)
    layout.forEach(([x, y, z, , rx, ry, rz], k) => {
      center[k].set(
        x * (1 - 0.1 * lift) + 0.105 * sin(t * 1.8 + k),
        y + (k === 2 ? 0.33 : 0.21) * lift + 0.11 * sin(t * 2 + k),
        z + 0.22 * sin(t + k),
      )
      base[k]
        .setFromEuler(
          angles.set(
            rx + 0.14 * sin(t * 1.4 + k) + gather * 0.9,
            ry + (k === 1 ? -1 : 1) * (0.18 * sin(t * 1.68) + lift * 0.26 + gather * 2.3),
            rz + 0.18 * sin(t * 1.8 + k) + gather * (k - 1) * 1.4,
            'ZXY',
          ),
        )
        .multiply(spin[k])
    })
    pieces.forEach(({ cube, states, moves, row, col }, i) => {
      const local = t - 0.105 * (2 - cube)
      const index = Math.min(5, Math.max(0, Math.floor((local - 1.06) / 0.47)))
      const { axis, angle } = moves[index]
      const a = 1.06 + 0.47 * index
      pivot.setFromAxisAngle(axis, angle * ease(a, a + 0.41, local))
      pivot.premultiply(base[cube])
      obj.quaternion.copy(states[index].rotation).premultiply(pivot)
      const size = layout[cube][3] / 3
      obj.position
        .copy(states[index].position)
        .applyQuaternion(pivot)
        .multiplyScalar(size)
        .add(center[cube])
      const f = ease(3.92 + 0.035 * col, 5.93 + 0.055 * row, t)
      // Each shell tile follows a helical path to a tapered ring of the cob.
      const arc = sin(f * PI)
      const theta = ((col - 3.5) * tau) / 9 + (1 - f) * 2.2
      const taper = [0.61, 0.82, 0.94, 1, 1, 0.99, 0.94, 0.79, 0.49][row]
      const radius = 1.037 * taper + arc * 1.06
      dest.set(sin(theta) * radius, (row - 4) * 0.672 + 0.26, cos(theta) * radius)
      obj.position.lerp(dest, f)
      obj.position.y += arc * 0.42 * sin(i * 11)
      target.setFromEuler(angles.set(row === 8 ? -0.45 : row === 0 ? 0.24 : 0, theta, 0, 'YXZ'))
      obj.quaternion.slerp(target, f)
      // At the end of the dolly, align the front four columns with the logo grid.
      const blend = flatness.value
      if (blend > 0) {
        const x = Math.min(1.5, Math.max(-1.5, col - 3.5))
        const hidden = col < 2 || col > 5
        const inkWidth = 0.625 * taper
        dest.set(x * inkWidth, (row - 4) * 0.615 + 0.57, hidden ? -0.46 : 0)
        obj.position.lerp(dest, blend)
        obj.quaternion.slerp(target.identity(), blend)
      }
      const s = size * (1 - f) * (1 - 0.26 * arc)
      obj.scale.set(s + 0.78 * f * taper, s + 0.676 * f, s + 0.47 * f * taper)
      if (blend > 0) obj.scale.lerp(dest.set(0.625 * taper, 0.616, 0.13), blend)
      obj.updateMatrix()
      cubes.setMatrixAt(i, obj.matrix)
    })
    cubes.instanceMatrix.needsUpdate = true
  }
  return {
    pose,
    dispose() {
      geometry.dispose()
      material.dispose()
      cubes.dispose()
    },
  }
}

// Six independent curved surfaces. The spine, roll and width of each blade
// change as it flies in and folds around the lower half of the ear.
function createLeaf(scene: Scene, index: number, flatness: { value: number }) {
  const side = index % 2 === 0 ? 1 : -1,
    layer = Math.floor(index / 2)
  const front = layer === 2,
    back = layer === 0
  const geometry = new PlaneGeometry(1, 1, 16, 48)
  const material = new ShaderMaterial({
    vertexShader: leafVertex,
    fragmentShader: leafFragment,
    side: DoubleSide,
    uniforms: { flatness, frontLeaf: { value: front ? 1 : 0 } },
  })
  const mesh = new Object3D()
  const blade = new Mesh(geometry, material)
  blade.frustumCulled = false
  mesh.add(blade)
  scene.add(mesh)
  const pos = geometry.getAttribute('position'),
    uv = geometry.getAttribute('uv')
  function pose(t: number) {
    const u = t - index * 0.18
    const enter = ease(5.68, 7.32, u)
    mesh.visible = enter > 0
    if (!mesh.visible) return
    const wrap = ease(6.58, 8.02, u)
    const loose = 1 - wrap
    const flight = 1 - enter
    mesh.scale.setScalar(enter * (1 - 0.18 * loose))
    mesh.rotation.set(
      0.38 * loose * sin(t * 3 + index),
      side * (flight * 1.9 + 0.35 * loose),
      side * (flight * 1.32 - 0.56 * loose),
    )
    mesh.position.set(
      side * flight * (3.35 - layer * 0.16),
      flight * (back ? 1.82 : -1.96) + loose * 0.16 * sin(t * 4),
      flight * (layer - 1) * 1.76,
    )
    for (let i = 0; i < pos.count; i++) {
      const h = uv.getY(i),
        v = uv.getX(i) * 2 - 1
      const curve = pow(Math.max(0, sin(PI * h)), 0.69)
      const width = curve * (front ? 0.62 : 0.73) + 0.028 * (1 - h)
      const tip = front ? 1.32 : back ? 1.6 : 2.28
      const x =
        side *
        ((front ? 2.15 : back ? 1.26 : 1.94) * h +
          curve * (front ? 0.05 : 0.3) +
          loose * h * h * 0.97 +
          v * width)
      const y = -3.34 + (tip + 3.34) * h - 0.33 * v * width + loose * 0.31 * sin(6 * h + t) * h
      const z =
        (back ? -1.28 : front ? 1.48 : 0.48) * (0.18 + 0.82 * sin(h * 2.35)) +
        curve * (front ? 0.31 : 0.18) * (1 - v * v) -
        v * width * 0.58 +
        loose * h * 0.83 * cos(h * 4 + index)
      const ink = flatness.value
      pos.setXYZ(i, x * (1 + 0.04 * ink), y * (1 - 0.094 * ink) - 0.26 * ink, z * (1 - 0.74 * ink))
    }
    pos.needsUpdate = true
    geometry.computeVertexNormals()
  }
  return {
    pose,
    dispose() {
      geometry.dispose()
      material.dispose()
    },
  }
}

export function createStage(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  const camera = new PerspectiveCamera(38, 1, 0.1, 60)
  const scene = new Scene()
  const flatness = { value: 0 }
  const actors = [
    createCubes(scene, flatness),
    ...Array.from({ length: 6 }, (_, i) => createLeaf(scene, i, flatness)),
  ]
  let width = 0
  function draw(t: number) {
    const dim = Math.min(
      1536,
      Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)),
    )
    if (width !== dim && dim > 0) {
      renderer.setSize(dim, dim, false)
      width = dim
    }
    const orbit = ease(4.47, 8.93, t)
    const push = ease(3.7, 5.7, t) - ease(6.21, 8.7, t)
    const angle = orbit * tau
    const elevation = 0.3 * sin(angle) - 0.045 * push
    const d = 14.75 - 0.52 * sin(t * 0.7) * (1 - orbit) - 1.1 * push + 11.7 * ease(9.04, 10.86, t)
    camera.position.set(
      d * sin(angle) * cos(elevation),
      d * sin(elevation),
      d * cos(angle) * cos(elevation),
    )
    camera.lookAt(0, 0, 0)
    camera.rotateZ(-0.14 * sin(angle))
    flatness.value = ease(9.05, 10.62, t)
    actors.forEach((actor) => actor.pose(t))
    renderer.render(scene, camera)
  }
  return {
    draw,
    dispose() {
      actors.forEach((a) => a.dispose())
      renderer.dispose()
    },
  }
}

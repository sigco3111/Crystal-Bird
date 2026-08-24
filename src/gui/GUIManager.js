import { Pane } from 'tweakpane';

export class GUIManager {
  constructor(shaderMaterial, postProcessing, flowfieldSystem, sparkleSystem) {
    const urlParams = new URLSearchParams(window.location.search);
    this.debugMode = urlParams.get('mode') === 'debug';

    if (this.debugMode) {
      this.pane = new Pane({ title: '컨트롤', expanded: false });
    } else {
      this.pane = null;
    }

    this.shaderMaterial = shaderMaterial;
    this.postProcessing = postProcessing;
    this.flowfieldSystem = flowfieldSystem;
    this.sparkleSystem = sparkleSystem;
    this.cloudBackground = null;

    this.params = {
      shader: { mosaic: 27.0 },
      colors: { glowColor: '#186dec', accentColor: '#20558d' },
      bloom: { strength: 0.01, radius: 1.0, threshold: 0.8 },
      glow: { intensity: 0.4 },
      chromatic: { aberration: 0.0 },
      filmGrain: { intensity: 0.08 },
      flowfield: {
        strength: 0.65,
        frequency: 1.0,
        influence: 0.95,
        size: 10.0,
        color1: '#6ab7ff',
        color2: '#1672d3',
        color3: '#0a3d6e',
      },
      sparkle: { color: '#ffffff', size: 1.0 },
      clouds: { opacity: 0.3, tint: '#00aaff' },
    };

    if (this.debugMode) {
      this.setupControls();
    }
  }

  setupControls() {
    this.setupShaderControls();
    this.setupColorControls();
    this.setupSparkleControls();
    this.setupBloomControls();
    this.setupGlowControls();
    this.setupChromaticAberrationControls();
    this.setupFilmGrainControls();
  }

  setupShaderControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '셰이더 머티리얼' });
    folder
      .addBinding(this.params.shader, 'mosaic', { min: 1, max: 40, step: 0.1 })
      .on('change', (ev) => {
        this.shaderMaterial.material.uniforms.uMosaic.value = ev.value;
      });
  }

  setupColorControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '색상' });
    folder
      .addBinding(this.params.colors, 'glowColor', { view: 'color' })
      .on('change', (ev) => {
        this.shaderMaterial.material.uniforms.uGlowColor.value.set(ev.value);
      });
    folder
      .addBinding(this.params.colors, 'accentColor', { view: 'color' })
      .on('change', (ev) => {
        this.shaderMaterial.material.uniforms.uAccentColor.value.set(ev.value);
      });
  }

  setupSparkleControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '반짝임 입자' });
    folder
      .addBinding(this.params.sparkle, 'size', { min: 0.1, max: 5, step: 0.1 })
      .on('change', (ev) => {
        this.sparkleSystem.material.uniforms.uSize.value = ev.value;
      });
    folder
      .addBinding(this.params.sparkle, 'color', { view: 'color' })
      .on('change', (ev) => {
        this.sparkleSystem.material.uniforms.uColor.value.set(ev.value);
      });
  }

  setupBloomControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '블룸 효과' });
    folder
      .addBinding(this.params.bloom, 'strength', { min: 0, max: 3, step: 0.01 })
      .on('change', (ev) => {
        this.postProcessing.bloomPass.strength = ev.value;
      });
    folder
      .addBinding(this.params.bloom, 'radius', { min: 0, max: 1, step: 0.01 })
      .on('change', (ev) => {
        this.postProcessing.bloomPass.radius = ev.value;
      });
    folder
      .addBinding(this.params.bloom, 'threshold', {
        min: 0,
        max: 1,
        step: 0.01,
      })
      .on('change', (ev) => {
        this.postProcessing.bloomPass.threshold = ev.value;
      });
  }

  setupGlowControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '글로우 효과' });
    folder
      .addBinding(this.params.glow, 'intensity', {
        min: 0,
        max: 10,
        step: 0.01,
      })
      .on('change', (ev) => {
        this.postProcessing.glowPass.uniforms.uIntensity.value = ev.value;
      });
  }

  setupChromaticAberrationControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '색수차' });
    folder
      .addBinding(this.params.chromatic, 'aberration', {
        min: 0,
        max: 0.02,
        step: 0.001,
      })
      .on('change', (ev) => {
        this.postProcessing.chromaticAberrationPass.uniforms.uAberration.value =
          ev.value;
      });
  }

  setupFilmGrainControls() {
    if (!this.pane) return;
    const folder = this.pane.addFolder({ title: '필름 그레인' });
    folder
      .addBinding(this.params.filmGrain, 'intensity', {
        min: 0,
        max: 0.3,
        step: 0.01,
      })
      .on('change', (ev) => {
        this.postProcessing.filmGrainPass.uniforms.uIntensity.value = ev.value;
      });
  }

  addFlowfieldControls(flowfieldSystem) {
    if (!this.pane || !flowfieldSystem) return;

    const folder = this.pane.addFolder({ title: '플로우필드 입자' });

    folder
      .addBinding(this.params.flowfield, 'size', { min: 1, max: 30, step: 0.5 })
      .on('change', (ev) => {
        flowfieldSystem.getMaterial().uniforms.uSize.value = ev.value;
      });
    folder
      .addBinding(this.params.flowfield, 'strength', {
        min: 0,
        max: 2,
        step: 0.01,
      })
      .on('change', (ev) => {
        flowfieldSystem.getUniforms().uStrength.value = ev.value;
      });
    folder
      .addBinding(this.params.flowfield, 'frequency', {
        min: 0.1,
        max: 1,
        step: 0.01,
      })
      .on('change', (ev) => {
        flowfieldSystem.getUniforms().uFrequency.value = ev.value;
      });
    folder
      .addBinding(this.params.flowfield, 'influence', {
        min: 0,
        max: 1,
        step: 0.01,
      })
      .on('change', (ev) => {
        flowfieldSystem.getUniforms().uInfluence.value = ev.value;
      });

    folder
      .addBinding(this.params.flowfield, 'color1', { view: 'color' })
      .on('change', (ev) => {
        flowfieldSystem.getMaterial().uniforms.uColor1.value.set(ev.value);
      });
    folder
      .addBinding(this.params.flowfield, 'color2', { view: 'color' })
      .on('change', (ev) => {
        flowfieldSystem.getMaterial().uniforms.uColor2.value.set(ev.value);
      });
    folder
      .addBinding(this.params.flowfield, 'color3', { view: 'color' })
      .on('change', (ev) => {
        flowfieldSystem.getMaterial().uniforms.uColor3.value.set(ev.value);
      });
  }

  getPane() {
    return this.pane;
  }

  addCloudControls(cloudBackground) {
    if (!this.pane || !cloudBackground) return;
    this.cloudBackground = cloudBackground;

    const folder = this.pane.addFolder({
      title: '구름 배경',
      expanded: false,
    });
    folder
      .addBinding(this.params.clouds, 'opacity', { min: 0, max: 1, step: 0.01 })
      .on('change', (ev) => {
        this.cloudBackground.setOpacity(ev.value);
      });
    folder
      .addBinding(this.params.clouds, 'tint', { view: 'color' })
      .on('change', (ev) => {
        this.cloudBackground.setTint(ev.value);
      });
  }

  addTreeControls(crystallineBranches) {
    if (!this.pane || !crystallineBranches) return;

    const branches = crystallineBranches.getBranchesData();
    if (branches && branches.length > 0) {
      const branchFolder = this.pane.addFolder({
        title: '나뭇가지',
        expanded: false,
      });

      branches.forEach(({ params, index }) => {
        const folder = branchFolder.addFolder({
          title: `나뭇가지 ${index + 1}`,
          expanded: false,
        });

        folder
          .addBinding(params, 'startX', {
            min: -2,
            max: 2,
            step: 0.05,
            label: '시점 X',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'startY', {
            min: -2,
            max: 2,
            step: 0.05,
            label: '시점 Y',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'startZ', {
            min: -2,
            max: 2,
            step: 0.05,
            label: '시점 Z',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'endX', {
            min: -2,
            max: 2,
            step: 0.05,
            label: '종점 X',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'endY', {
            min: -2,
            max: 2,
            step: 0.05,
            label: '종점 Y',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'endZ', {
            min: -2,
            max: 2,
            step: 0.05,
            label: '종점 Z',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'sag', {
            min: -0.2,
            max: 0.2,
            step: 0.005,
            label: '처짐',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
        folder
          .addBinding(params, 'radius', {
            min: 0.005,
            max: 0.05,
            step: 0.002,
            label: '반지름',
          })
          .on('change', () => crystallineBranches.rebuildBranch(index));
      });
    }

    const crystals = crystallineBranches.getCrystals();
    if (crystals && crystals.length > 0) {
      const crystalFolder = this.pane.addFolder({
        title: '수정',
        expanded: false,
      });

      crystals.forEach(({ group, material, params, index }) => {
        const folder = crystalFolder.addFolder({
          title: `수정 ${index + 1}`,
          expanded: false,
        });

        folder
          .addBinding(params, 'posX', {
            min: -3,
            max: 3,
            step: 0.05,
            label: 'X',
          })
          .on('change', (ev) => {
            group.position.x = ev.value;
          });
        folder
          .addBinding(params, 'posY', {
            min: -3,
            max: 3,
            step: 0.05,
            label: 'Y',
          })
          .on('change', (ev) => {
            group.position.y = ev.value;
          });
        folder
          .addBinding(params, 'posZ', {
            min: -3,
            max: 3,
            step: 0.05,
            label: 'Z',
          })
          .on('change', (ev) => {
            group.position.z = ev.value;
          });
        folder
          .addBinding(params, 'rotationZ', {
            min: 0,
            max: Math.PI * 2,
            step: 0.1,
            label: '회전',
          })
          .on('change', (ev) => {
            group.rotation.z = ev.value;
          });
        folder
          .addBinding(params, 'scale', {
            min: 0.01,
            max: 0.2,
            step: 0.005,
            label: '크기',
          })
          .on('change', (ev) => {
            group.scale.setScalar(ev.value);
          });
        folder
          .addBinding(params, 'color', { view: 'color', label: '색상' })
          .on('change', (ev) => {
            material.uniforms.uColor.value.set(ev.value);
          });
      });
    }
  }
}

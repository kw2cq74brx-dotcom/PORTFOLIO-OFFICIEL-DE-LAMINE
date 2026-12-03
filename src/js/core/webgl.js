// WebGL accéléré par la carte graphique ?
// Sans carte graphique (vieux appareils, pilote bloqué, serveurs de test comme PageSpeed), le navigateur
// dessine avec le processeur : les effets 3D y feraient ramer toute la page, on garde alors leur
// rendu de secours (dégradé fixe pour le fond, sigle BLG en texte pour l'intro).
//  - « failIfMajorPerformanceCaveat » : le navigateur refuse le contexte s'il le sait lent ;
//  - nom du moteur de rendu : Chrome ne le signale pas toujours pour SwiftShader, on le repère donc
//    aussi par son nom (de même pour llvmpipe sous Linux et le pilote de base de Windows).
export const WEBGL_OPTIONS = { failIfMajorPerformanceCaveat: true };

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

let cached;
export function hasFastWebGL() {
  if (cached !== undefined) return cached;
  try {
    const gl = document.createElement('canvas').getContext('webgl', WEBGL_OPTIONS);
    if (!gl) {
      cached = false;
    } else {
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
      cached = !SOFTWARE_RENDERER.test(renderer);
      gl.getExtension('WEBGL_lose_context')?.loseContext(); // libère tout de suite ce contexte de test
    }
  } catch {
    cached = false;
  }
  return cached;
}

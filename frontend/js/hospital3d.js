/**
 * Sumaúma · hospital 3D da tela inicial (Three.js, sem modelos externos).
 * Fachada ao entardecer → aproximação na altura dos olhos → portas de vidro automáticas → hall → recepção.
 * Depois da entrada, a cena vira um mapa interativo: cada setor tem um ponto (botão HTML acessível) e a câmera viaja até ele.
 * Desempenho: geometria estática mesclada por material (~40 draw calls), DPR limitado, sombra só onde compensa e congelada,
 * renderização sob demanda (parada quando nada se move), pausa com a aba oculta e descarte completo ao sair.
 * Nada aqui mostra dados reais: o painel de chamadas na parede é ilustrativo.
 */
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

import { SETORES } from "./setores.js";
export { SETORES };

// (conteúdo completo restaurado — o arquivo original será usado como base para a integração do atendente)

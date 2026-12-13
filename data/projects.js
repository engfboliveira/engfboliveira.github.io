/**
 * CATÁLOGO MODULAR DE PROJETOS — FABIANO BARROS DE OLIVEIRA
 * =========================================================
 * Ordem estratégica: Engenharia Mecânica, PD&I e Simulação CAE (CFD/DEM/FEA) em primeiro plano;
 * Gêmeos Digitais, Usinagem CNC e Visualização Técnica em seguida; Acervo CGI/Artístico ao final.
 *
 * Categorias de filtro disponíveis (categoryKey):
 * - "dem-cae"      -> Simulação CAE (CFD / DEM / FEA)
 * - "cad-mecanico" -> Projetos Mecânicos & CAD/CAM
 * - "pbr-digital"  -> Gêmeos Digitais & Visualização 3D
 */

window.PORTFOLIO_PROJECTS = [
  /* ===================== 1. ENGENHARIA, PD&I & SIMULAÇÃO CAE ===================== */
  {
    id: "distribuidor-racao",
    code: "PRJ-01",
    categoryKey: "dem-cae",
    categoryLabel: "Simulação DEM & PD&I",
    title: "Distribuidor de Ração & Gêmeo Digital de Secagem Industrial",
    subtitle: "Otimização da dispersão granular em secadora industrial via Método dos Elementos Discretos (DEM)",
    context: "ISTEO (SENAI-ES) · Projeto Alinutri / PD&I Industrial",
    period: "2025 – Atual",
    role: "Coordenador de Projeto & Simulação DEM / Projeto Mecânico",
    cover: "assets/projects/distribuidor-racao/cover.jpg",
    summary:
      "Modelagem e simulação computacional DEM do braço espalhador oscilante e transporte em esteira para modernização de secadora industrial de ração animal, reduzindo perdas por despejo irregular e consumo energético.",
    description:
      "Desenvolvido no âmbito de PD&I no Instituto SENAI de Tecnologia em Eficiência Operacional (ISTEO), este projeto integra o desenvolvimento de atuadores e mecanismos de distribuição com simulações avançadas pelo Método dos Elementos Discretos (DEM). A análise avaliou a cinemática do braço espalhador (varredura angular de 33,5° sobre leito de 2,2 m), perfis de velocidade de partículas, distribuição transversal de massa e segregação granulométrica, subsidiando o controle automatizado e a arquitetura do gêmeo digital do processo de secagem.",
    highlights: [
      "Simulação DEM tridimensional em regime transiente avaliando raio de partícula, distribuição de massa e magnitude de velocidade (até 5,2 m/s).",
      "Parametrização geométrica do braço espalhador (ângulo de abertura de 33,5° e largura útil de 2,2 m) para homogeneização da camada de secagem.",
      "Base física para detecção de anomalias operacionais, melhoria contínua da qualidade do produto e eficiência térmica da secadora."
    ],
    tools: ["Simulação DEM", "Lethe / Rocky", "ParaView", "CAD 3D", "Python", "Gêmeo Digital"],
    media: [
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/braco-espalhador-isometrico-01.mp4",
        poster: "assets/projects/distribuidor-racao/poster-isometrico-01.jpg",
        caption: "Simulação DEM 3D (Vista Isométrica 01) — Dinâmica de espalhamento granular sobre o leito da secadora"
      },
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/braco-espalhador-isometrico-02.mp4",
        poster: "assets/projects/distribuidor-racao/poster-isometrico-02.jpg",
        caption: "Simulação DEM 3D (Vista Isométrica 02) — Regime contínuo de deposição e formação de leito"
      },
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/braco-espalhador-vista-topo.mp4",
        poster: "assets/projects/distribuidor-racao/poster-vista-topo.jpg",
        caption: "Simulação DEM (Vista Superior) — Varredura oscilante do braço distribuidor e cobertura transversal"
      },
      {
        type: "video",
        src: "assets/projects/distribuidor-racao/alimentacao-esteira-dem.mp4",
        poster: "assets/projects/distribuidor-racao/poster-esteira.jpg",
        caption: "Simulação DEM de Alimentação — Campo de velocidade na descarga do duto sobre a esteira"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/cover.jpg",
        caption: "Distribuição espacial por raio de partículas (4,5 a 7,5 mm) em perspectiva isométrica"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/campo-velocidade-topo.jpg",
        caption: "Mapa de magnitude de velocidade (v Magnitude) e padrões de ondas de deposição na esteira"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/distribuicao-massa-topo.jpg",
        caption: "Análise de densidade superficial e distribuição de massa (kg) ao longo da zona de secagem"
      },
      {
        type: "image",
        src: "assets/projects/distribuidor-racao/configuracao-geometrica.jpg",
        caption: "Configuração geométrica e cinemática do braço distribuidor (ângulo de 33,5° e vão de 2,2 m)"
      }
    ]
  },
  {
    id: "ciclone-separador-cfd-dem",
    code: "PRJ-02",
    categoryKey: "dem-cae",
    categoryLabel: "Simulação Multifásica CFD-DEM",
    title: "Ciclone Separador & Sistemas Multifásicos (CFD-DEM)",
    subtitle: "Acoplamento fluido-partícula (Syamlal-O'Brien / Wen-Yu) em ciclone separador, leito fluidizado borbulhante e transporte pneumático denso",
    context: "Pesquisa Aplicada em Escoamentos Multifásicos · IFES",
    period: "2025 – 2026",
    role: "Modelagem Computacional CFD-DEM, Geração de Malha & Pós-Processamento",
    cover: "assets/projects/ciclone-separador-cfd-dem/cover.jpg",
    summary:
      "Simulações acopladas CFD-DEM avaliando dinâmica gás-sólido, queda de pressão radial, forças de colisão partícula-parede e eficiência de separação em ciclone industrial, complementadas por estudos de leito fluidizado e transporte pneumático.",
    description:
      "Estudo computacional multifásico focado na interação fluido-partícula em equipamentos de processamento de sólidos a granel e reatores de conversão de biomassa. No ciclone separador, adotou-se a correlação de arrasto de Syamlal & O'Brien (calculando arrasto aerodinâmico, gravidade e contatos elásticos/friccionais), revelando o gradiente radial de pressão (zona de compressão nas paredes tangenciais e núcleo central de baixa pressão) e os campos de velocidade e colisão das partículas. A linha de pesquisa abrange ainda simulações acopladas de leito fluidizado borbulhante (correlação Wen-Yu) e transporte pneumático em fase densa, visando otimização paramétrica (famílias Stairmand / Lapple) entre perda de carga e eficiência de coleta.",
    highlights: [
      "Acoplamento CFD-DEM (Syamlal & O'Brien) capturando o vórtice central de baixa pressão, trajetória helicoidal e forças de colisão partícula-parede no ciclone.",
      "Workflow completo: dimensionamento paramétrico, modelagem CAD, geração de malha computacional estruturada e pós-processamento avançado em ParaView.",
      "Benchmarks multifásicos complementares de leito fluidizado borbulhante e transporte pneumático em fase densa (fração de vazio e rastreamento de >30 mil partículas)."
    ],
    tools: ["CFD-DEM", "OpenFOAM / Lethe", "ParaView", "Syamlal-O'Brien", "Escoamentos Multifásicos", "CAD 3D"],
    media: [
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/ciclone-velocidade-particulas.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-vel-particulas.jpg",
        caption: "CFD-DEM — Trajetória helicoidal e magnitude de velocidade das partículas no ciclone separador (até 15 m/s)"
      },
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/ciclone-queda-pressao.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-queda-pressao.jpg",
        caption: "CFD-DEM (Seção Longitudinal) — Gradiente radial de pressão (P_G) e núcleo central de baixa pressão"
      },
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/ciclone-forca-colisao.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-forca-colisao.jpg",
        caption: "CFD-DEM — Mapa tridimensional das forças de colisão partícula-partícula e partícula-parede (desgaste erosivo)"
      },
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/ciclone-velocidade-gas-s1.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-vel-gas-s1.jpg",
        caption: "CFD-DEM — Campo de velocidade da fase gasosa (ar) em corte longitudinal (Seção 1)"
      },
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/ciclone-velocidade-gas-s2.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-vel-gas-s2.jpg",
        caption: "CFD-DEM — Escoamento do gás e vórtice de saída no duto superior (Seção 2)"
      },
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/transporte-pneumatico-denso.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-transporte-pneumatico.jpg",
        caption: "CFD-DEM — Transporte pneumático em fase densa: evolução da fração de vazio (void_fraction) e dunas granulares"
      },
      {
        type: "video",
        src: "assets/projects/ciclone-separador-cfd-dem/leito-fluidizado-borbulhante.mp4",
        poster: "assets/projects/ciclone-separador-cfd-dem/poster-leito-borbulhante.jpg",
        caption: "CFD-DEM — Leito fluidizado borbulhante acoplando velocidade do gás e suspensão do leito particulado"
      },
      {
        type: "image",
        src: "assets/projects/ciclone-separador-cfd-dem/malha-computacional-ciclone.jpg",
        caption: "Malha computacional volumétrica do ciclone separador com identificação das condições de contorno (bc_id)"
      },
      {
        type: "image",
        src: "assets/projects/ciclone-separador-cfd-dem/geometria-cad-malha-ciclone.jpg",
        caption: "Comparativo entre preparação de malha superficial (quads) e modelo CAD paramétrico com flanges de montagem"
      },
      {
        type: "image",
        src: "assets/projects/ciclone-separador-cfd-dem/esboco-parametrico-01.jpg",
        caption: "Estudo analítico e rascunhos de parametrização geométrica (famílias Stairmand / Lapple)"
      },
      {
        type: "image",
        src: "assets/projects/ciclone-separador-cfd-dem/esboco-parametrico-02.jpg",
        caption: "Definição de variáveis de decisão e restrições para otimização de perda de carga vs. eficiência de coleta"
      }
    ]
  },
  {
    id: "rilaa",
    code: "PRJ-03",
    categoryKey: "cad-mecanico",
    categoryLabel: "Projeto Mecânico & Detalhamento Executivo",
    title: "RILAA — Régua Independente Lamelar Auto Ajustável",
    subtitle: "Engenharia mecânica em SolidWorks, 3 variantes de acionamento elástico e detalhamento executivo para fornos de pelotização",
    context: "ISTEO (SENAI-ES) · Vale S.A. × DSL Engenharia",
    period: "2023 – 2024",
    role: "Projetista Mecânico (Modelagem 3D, GD&T, Vistas Explodidas e Pacote de Fabricação)",
    cover: "assets/projects/rilaa/cover.jpg",
    summary:
      "Desenvolvimento mecânico completo em SolidWorks de dispositivo autoajustável (versões RILAA-MH, RILAA-ML e RILAA-MT) para interface comporta-grelhas de fornos de pelotização, incluindo montagem modular em série de 4 metros e detalhamento 2D para fabricação.",
    description:
      "Executado no Instituto SENAI de Tecnologia (ISTEO) em parceria com Vale S.A. e DSL Engenharia, o projeto RILAA visou otimizar operação, manutenção e segurança na interface do conjunto comporta e grelhas de fornos de pelotização de minério de ferro. Foram modeladas três concepções construtivas completas — RILAA-MH (mola helicoidal DIN 2098 com guias e haste), RILAA-ML (feixe de mola tipo lâmina) e RILAA-MT (mola de torção) — além de mecanismo limitador de curso linear/angular, especificação de elementos normalizados DIN, bicos graxeiros estratégicos, vistas explodidas com balões e folhas executivas A3/A4 com BOM, culminando na montagem em série de 10 módulos (4.000 mm).",
    highlights: [
      "Três arquiteturas completas em SolidWorks 2023: RILAA-MH (mola helicoidal DIN 2098), RILAA-ML (mola lâmina) e RILAA-MT (mola de torção), com mecanismo limitador ajustável.",
      "Detalhamento executivo integral para fabricação e caldeiraria em formatos A3/A4 com especificação de soldagem, tolerâncias dimensionais (DIN 509 / ajustes H11), vistas explodidas e listas de materiais (BOM).",
      "Integração modular em série de 10 unidades independentes totalizando 4.000 mm (4 m) de extensão operacional no forno de pelotização."
    ],
    tools: ["SolidWorks", "GD&T", "Normas DIN", "Caldeiraria & Soldagem", "Detalhamento 2D / BOM", "Mineração"],
    media: [
      {
        type: "image",
        src: "assets/projects/rilaa/cover.jpg",
        caption: "Montagem principal RILAA-MH (Mola Helicoidal DIN 2098) com mecanismo limitador, base fixa e lâmina independente"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/montagem-serie-10-modulos.jpg",
        caption: "Montagem modular em série composta por 10 conjuntos RILAA-MH lado a lado (comprimento total de 4.000 mm)"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/vista-explodida-rilaa-mh.jpg",
        caption: "Vista explodida completa do modelo RILAA-MH com balões enumerados para montagem e manutenção"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/dispositivo-mola-helicoidal.jpg",
        caption: "Subconjunto autoajustável RILAA-MH: mola helicoidal DIN 2098, guias usinadas, haste e engate articulado"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/mecanismo-limitador.jpg",
        caption: "Mecanismo limitador ajustável responsável pela limitação linear/angular e atenuação de esforços"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/conjunto-base-lamina.jpg",
        caption: "Subconjunto estrutural de caldeiraria: base fixa, lâmina independente e bases de junção"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/montagem-rilaa-ml.jpg",
        caption: "Variante construtiva RILAA-ML equipada com elemento elástico de mola tipo lâmina (feixe de mola)"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/vista-explodida-rilaa-ml.jpg",
        caption: "Vista explodida com balões de identificação da variante RILAA-ML"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/montagem-rilaa-mt.jpg",
        caption: "Variante construtiva RILAA-MT projetada com sistema de mola de torção e retorno ajustável"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/vista-explodida-rilaa-mt.jpg",
        caption: "Vista explodida com balões de identificação da variante RILAA-MT"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/desenho-tecnico-rilaa-mh.jpg",
        caption: "Folha de detalhamento executivo 2D da montagem principal RILAA-MH com limites de curso e lista de materiais"
      },
      {
        type: "image",
        src: "assets/projects/rilaa/desenho-tecnico-conjunto-4m.jpg",
        caption: "Folha de detalhamento geral da montagem em série de 10 unidades (4.000 mm)"
      }
    ]
  },
  {
    id: "filtro-manga",
    code: "PRJ-04",
    categoryKey: "dem-cae",
    categoryLabel: "Projeto CAD & Análise Estrutural FEA",
    title: "Filtro de Manga Industrial — Projeto CAD & Validação Estrutural FEA",
    subtitle: "Modelagem mecânica em SolidWorks, otimização com contraventamento e memorial de cálculo FEA no SimScale (NBR 8800 / AWS D1.1)",
    context: "Projeto Estrutural & Equipamento Industrial · ENPRO Jr. (Serra, ES)",
    period: "Março 2025",
    role: "Projetista Mecânico & Analista Estrutural FEA",
    cover: "assets/projects/filtro-manga/cover.jpg",
    summary:
      "Projeto mecânico 3D em SolidWorks e análise estrutural por Elementos Finitos (SimScale) da base metálica contraventada em aço ASTM A36 para suporte de filtro de manga industrial de 516 kg, validada pelas normas NBR 8800:2008, NBR 8681:2003 e AWS D1.1.",
    description:
      "Elaborado em conjunto com a equipe técnica para validação estrutural de um filtro de manga industrial (massa nominal de 516 kg; carga de projeto de 5,57 kN considerando 10% de acréscimo operacional). Após identificar concentrações de tensão na iteração inicial sem contraventamento (pico de 227,1 MPa), projetou-se a Revisão 2 em aço ASTM A36 (Fy = 250 MPa) incorporando contraventamento diagonal, cantoneiras de apoio e sapatas reforçadas chumbadas ao solo. A validação FEA com malha tetraédrica no SimScale reduziu a tensão máxima nas faces de apoio para 35,33 MPa (fator de confiabilidade FC ≈ 3,47 frente à tensão admissível de 125 MPa) e limitou o deslocamento máximo a 0,491 mm.",
    highlights: [
      "Redesenho estrutural (Revisão 2) com introdução de contraventamento metálico em aço ASTM A36, reduzindo drasticamente os picos de Von Mises frente à revisão inicial sem travamento.",
      "Validação estática FEA no SimScale sob carga distribuída de 5,57 kN: tensão máxima de 35,33 MPa nas interfaces de apoio (FC ≈ 3,47; FS = 2) e deslocamento máximo de 0,491 mm.",
      "Memorial de cálculo completo e folhas executivas de fabricação em conformidade com NBR 8800:2008, NBR 8681:2003 e recomendações de soldagem AWS D1.1."
    ],
    tools: ["SolidWorks", "SimScale (FEA)", "Estruturas Metálicas", "NBR 8800 / AWS D1.1", "Memorial de Cálculo", "ASTM A36"],
    media: [
      {
        type: "image",
        src: "assets/projects/filtro-manga/cover.jpg",
        caption: "Montagem completa do Filtro de Manga industrial com câmara filtrante, bocais, tremonha e base metálica"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/estrutura-metalica-contraventada.jpg",
        caption: "Revisão 2 — Estrutura metálica de suporte em tubos quadrados, cantoneiras, contraventamento diagonal e sapatas soldadas"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-von-mises-isometrica.jpg",
        caption: "Análise FEA (SimScale) — Mapa isométrico de tensões de Von Mises na estrutura contraventada (35,33 MPa nas faces de apoio)"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-von-mises-frontal.jpg",
        caption: "Análise FEA (SimScale) — Vista frontal das tensões de Von Mises (escala ampliada 20×)"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-deslocamento-isometrica.jpg",
        caption: "Análise FEA — Magnitude de deslocamento isométrica (máximo de 0,491 mm sob carga de 5,57 kN)"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-deslocamento-frontal.jpg",
        caption: "Análise FEA — Vista frontal da deformada e distribuição de deslocamentos nos pórticos"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-deslocamento-detalhe.jpg",
        caption: "Detalhe das regiões de maior deslocamento nas cantoneiras superiores de apoio do filtro"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/condicoes-contorno-apoios.jpg",
        caption: "Condições de contorno FEA — Restrições fixas de engastamento nas sapatas com parafusos chumbadores"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/condicoes-contorno-carga.jpg",
        caption: "Condições de contorno FEA — Aplicação da carga distribuída uniforme de 5,57 kN nas cantoneiras de apoio"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/fea-comparativo-sem-contraventamento.jpg",
        caption: "Comparativo de engenharia (Revisão 1 sem contraventamento) — Pico de 227,1 MPa que motivou o reforço estrutural"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/estrutura-revisao-inicial.jpg",
        caption: "Geometria estrutural inicial (Revisão 1) anterior à inserção dos perfis de contraventamento"
      },
      {
        type: "image",
        src: "assets/projects/filtro-manga/conjunto-filtro-superior.jpg",
        caption: "Subconjunto superior do Filtro de Manga (516 kg) utilizado para definição das cargas estáticas de projeto"
      }
    ]
  },
  {
    id: "triturador-forrageiro-milho",
    code: "PRJ-05",
    categoryKey: "dem-cae",
    categoryLabel: "CAD 3D & Análise Dinâmica DEM",
    title: "Triturador Forrageiro de Milho — Projeto Mecânico & Dinâmica DEM",
    subtitle: "Modelagem construtiva em chapas metálicas e simulação numérica de processamento granular na câmara de corte",
    context: "PD&I em Maquinário Agrícola · Engenharia Mecânica",
    period: "2025 – 2026",
    role: "Projetista Mecânico & Analista de Simulação DEM",
    cover: "assets/projects/triturador-forrageiro-milho/cover.jpg",
    summary:
      "Desenvolvimento CAD 3D completo de triturador forrageiro acoplado a motor elétrico, aliado à simulação dinâmica DEM do escoamento, impacto no rotor de martelos/facas e classificação em peneira perfurada.",
    description:
      "Projeto voltado ao setor agroindustrial combinando concepção mecânica orientada à fabricação (caldeiraria em chapas dobradas, moega de alimentação, câmara de trituração articulada para manutenção, rotor rotativo e cavalete estrutural) com validação virtual por Método dos Elementos Discretos (DEM). As simulações dinâmicas permitiram visualizar a trajetória dos grãos de milho na alimentação, a interação com o conjunto girante e a eficiência de passagem pela peneira classificadora.",
    highlights: [
      "Arquitetura mecânica completa com câmara basculante para acesso rápido ao rotor, peneira intercambiável e acoplamento direto de motor elétrico.",
      "4 cenários de análise dinâmica DEM avaliando alimentação na moega, zona de impacto nas lâminas/martelos e retenção na tela perfurada.",
      "Renderização técnica de produto para comunicação executiva de engenharia e validação conceitual de protótipo."
    ],
    tools: ["SolidWorks", "Simulação DEM", "Caldeiraria", "Máquinas Agrícolas", "Blender 3D", "ParaView"],
    media: [
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-02.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-02.jpg",
        caption: "Análise Dinâmica DEM (Detalhe Interno) — Interação dos grãos de milho com o rotor e peneira perfurada"
      },
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-01.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-01.jpg",
        caption: "Análise Dinâmica DEM (Câmara Completa) — Escoamento granular contínuo e zona de cisalhamento"
      },
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-03.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-03.jpg",
        caption: "Análise Dinâmica DEM (Vista Frontal) — Distribuição axial de partículas na câmara de processamento"
      },
      {
        type: "video",
        src: "assets/projects/triturador-forrageiro-milho/analise-dinamica-dem-04.mp4",
        poster: "assets/projects/triturador-forrageiro-milho/poster-dem-04.jpg",
        caption: "Análise Dinâmica DEM (Conjunto Global) — Alimentação gravitacional na moega superior e descarga"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cover.jpg",
        caption: "Renderização técnica 3D do conjunto completo do triturador forrageiro"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/render-camara-aberta-motor.jpg",
        caption: "Detalhe da carcaça basculante aberta para inspeção/manutenção e acoplamento do motor elétrico"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/render-detalhe-alimentacao.jpg",
        caption: "Detalhe construtivo da moega superior, bocal alimentador inclinado e fixações parafusadas"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/render-vista-lateral.jpg",
        caption: "Vista lateral do equipamento evidenciando ergonomia de alimentação e estrutura tubular"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cad-isometrico.jpg",
        caption: "Modelo CAD 3D sombreado com arestas técnicas"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cad-corte-rotor-peneira.jpg",
        caption: "Vista em seção exibindo a geometria interna do rotor, facas e peneira inferior"
      },
      {
        type: "image",
        src: "assets/projects/triturador-forrageiro-milho/cad-wireframe-tecnico.jpg",
        caption: "Representação técnica em linhas ocultas (wireframe) da montagem mecânica"
      }
    ]
  },
  {
    id: "moinho-bolas-dem",
    code: "PRJ-06",
    categoryKey: "dem-cae",
    categoryLabel: "Simulação DEM & Mineração",
    title: "Moinho de Bolas Descontínuo — Simulação DEM de Carga e Moagem",
    subtitle: "Análise quantitativa do regime de cascata, transferência de energia mecânica e interação esferas de aço / minério de ferro",
    context: "Estudo Computacional em Beneficiamento Mineral · DEM",
    period: "2025 – 2026",
    role: "Modelagem Computacional DEM & Parametrização Analítica",
    cover: "assets/projects/moinho-bolas-dem/cover.jpg",
    summary:
      "Simulação numérica pelo Método dos Elementos Discretos (DEM) de moinho de bolas descontínuo operando a 54 rpm com 15 kg de esferas de aço (16–25 mm) e 1,6 kg de minério de ferro (6,3–9,5 mm) para previsão de moagem e desgaste.",
    description:
      "Estudo aplicado ao beneficiamento mineral utilizando o Método dos Elementos Discretos (DEM) para investigar a transferência de energia mecânica e o regime de movimento da carga no interior de um moinho de bolas descontínuo. A velocidade rotacional alvo de 54 rpm foi obtida por cálculos analíticos, e os parâmetros de contato e coeficientes de atrito entre interfaces foram calibrados com base em validação experimental de literatura especializada (Ramos, E. S.), permitindo prever zonas de impacto, abrasão e eficiência de cominuição em diferentes faixas granulométricas.",
    highlights: [
      "Modelagem polidispersa realista combinando 15 kg de corpos moedores de aço (Ø 16 a 25 mm) e 1,6 kg de minério de ferro (Ø 6,3 a 9,5 mm).",
      "Regime operacional calculado analiticamente (rotação do tambor a 54 rpm) com monitoramento tridimensional do campo de velocidade (até 2,2 m/s).",
      "Parâmetros tribológicos e de contato validados frente a ensaios experimentais de referência para previsão de eficiência de moagem e desgaste de revestimentos."
    ],
    tools: ["Simulação DEM", "Lethe / ParaView", "Mineração", "Cálculo Analítico", "Cominuição"],
    media: [
      {
        type: "video",
        src: "assets/projects/moinho-bolas-dem/moinho-bolas-isometrico-dem.mp4",
        poster: "assets/projects/moinho-bolas-dem/poster-isometrico.jpg",
        caption: "Simulação DEM 3D (Vista Isométrica) — Regime de cascata/catarata e campo de velocidade (v Magnitude) das esferas e minério a 54 rpm"
      },
      {
        type: "video",
        src: "assets/projects/moinho-bolas-dem/moinho-bolas-secao-frontal-dem.mp4",
        poster: "assets/projects/moinho-bolas-dem/poster-frontal.jpg",
        caption: "Simulação DEM (Seção Transversal) — Comportamento dinâmico da carga de 15 kg de bolas de aço e 1,6 kg de minério de ferro"
      },
      {
        type: "image",
        src: "assets/projects/moinho-bolas-dem/cover.jpg",
        caption: "Distribuição instantânea de velocidades (0,03 a 2,2 m/s) e segregação granular no tambor rotativo"
      }
    ]
  },
  {
    id: "angulo-repouso-cafe",
    code: "PRJ-07",
    categoryKey: "dem-cae",
    categoryLabel: "Calibração Numérica DEM",
    title: "Calibração DEM de Ângulo de Repouso — Grãos de Café",
    subtitle: "Caracterização reológica e validação de parâmetros de contato granular em ensaio virtual de caixa bipartida",
    context: "Pesquisa Aplicada & Engenharia do Agronegócio",
    period: "2025 – 2026",
    role: "Modelagem Computacional DEM & Pós-Processamento em Python",
    cover: "assets/projects/angulo-repouso-cafe/cover.jpg",
    summary:
      "Simulação numérica DEM polidispersa e rotinas de pós-processamento em Python para determinação dos ângulos de repouso superior e inferior e evolução mássica de grãos de café.",
    description:
      "A calibração precisa de propriedades de atrito estático, atrito de rolamento e restituição é etapa fundamental para simulações confiáveis de máquinas agrícolas, silos e secadores. Neste estudo, modelou-se um aparato de descarga e retenção granular com partículas polidispersas (diâmetros entre 12,6 mm e 13,2 mm), extraindo séries temporais de descarga de massa (estabilização em ~9,0 kg) e perfis estatísticos dos ângulos de repouso superior e inferior frente a valores de referência experimental.",
    highlights: [
      "Modelagem DEM polidispersa com rastreamento de distribuição granulométrica (diâmetro) e campo instantâneo de velocidade (até 2,7 m/s).",
      "Pós-processamento automatizado em Python gerando bandas de confiança estatística para os ângulos de repouso superior (~25,8°) e inferior (~39,0° vs. Ref. 42°).",
      "Monitoramento transiente do escoamento mássico em múltiplos estágios até o equilíbrio estático da pilha granular."
    ],
    tools: ["Lethe / OpenFOAM", "Simulação DEM", "Python (Jupyter)", "ParaView", "Modelagem Matemática"],
    media: [
      {
        type: "video",
        src: "assets/projects/angulo-repouso-cafe/simulacao-dem-diametro.mp4",
        poster: "assets/projects/angulo-repouso-cafe/poster-diametro.jpg",
        caption: "Simulação DEM — Formação das pilhas superior e inferiores mapeada por diâmetro de partícula (0,0126–0,0132 m)"
      },
      {
        type: "video",
        src: "assets/projects/angulo-repouso-cafe/simulacao-dem-velocidade.mp4",
        poster: "assets/projects/angulo-repouso-cafe/poster-velocidade.jpg",
        caption: "Simulação DEM — Evolução transiente da magnitude de velocidade até o repouso estático dos grãos"
      },
      {
        type: "image",
        src: "assets/projects/angulo-repouso-cafe/cover.jpg",
        caption: "Estado estacionário do ensaio DEM polidisperso evidenciando os taludes superior e inferior"
      },
      {
        type: "image",
        src: "assets/projects/angulo-repouso-cafe/grafico-angulo-repouso.png",
        caption: "Curvas temporais (10–15 s) com faixa de desvio padrão dos ângulos de repouso superior e inferior do café"
      },
      {
        type: "image",
        src: "assets/projects/angulo-repouso-cafe/grafico-massa-tempo.png",
        caption: "Evolução temporal da massa acumulada (kg) no aparato durante os estágios de alimentação e acomodação"
      }
    ]
  },
  {
    id: "chassi-baja-sae",
    code: "PRJ-08",
    categoryKey: "dem-cae",
    categoryLabel: "Projeto CAD & Análise Estrutural FEA",
    title: "Chassi Tubular Off-Road Baja SAE — CAD & Validação Estrutural FEA",
    subtitle: "Modelagem estrutural tubular em SolidWorks e análise dinâmica/modal de vibrações no ANSYS (Equipe Baja SAE IFES)",
    context: "Equipe de Engenharia Baja SAE · IFES Campus Vitória",
    period: "2022",
    role: "Projetista & Analista de Cálculo Estrutural (FEA)",
    cover: "assets/projects/chassi-baja-sae/cover.jpg",
    summary:
      "Desenvolvimento geométrico e validação estrutural por Elementos Finitos (ANSYS) de chassi tubular off-road para competição Baja SAE, abrangendo impacto frontal, capotamento e análise de modos de vibrar.",
    description:
      "Atuação no subsistema de Cálculo Estrutural da equipe de Engenharia Baja SAE do IFES — Campus Vitória. O trabalho envolveu a modelagem de múltiplos protótipos de gaiola tubular em SolidWorks (integrando firewall, banco do piloto, berço do powertrain e ergonomia conforme regulamento técnico SAE) e a condução de simulações estruturais estáticas e dinâmicas no ANSYS (impacto frontal, capotamento e modos naturais de vibração, como o modo de corpo rígido/estrutura a 35,9 Hz), garantindo rigidez torcional e segurança do piloto com otimização de massa.",
    highlights: [
      "Validação estrutural e análise modal em Elementos Finitos no ANSYS avaliando deformação total, rigidez torcional e frequências naturais da estrutura tubular.",
      "Modelagem CAD 3D completa de soldagem/tubos (Weldments) no SolidWorks integrando cockpit, firewall traseiro e compartimento do motor.",
      "Documentação técnica formal registrada como produção técnica no Currículo Lattes (IFES, 2022)."
    ],
    tools: ["ANSYS (FEA)", "SolidWorks", "Estruturas Tubulares", "Análise Modal", "Baja SAE", "Blender 3D"],
    media: [
      {
        type: "video",
        src: "assets/projects/chassi-baja-sae/analise-modal-ansys-fea.mp4",
        poster: "assets/projects/chassi-baja-sae/poster-modal-ansys.jpg",
        caption: "ANSYS Mechanical (FEA) — Animação de modo de vibrar (frequência 35,9 Hz) e distribuição de deformação total no chassi tubular"
      },
      {
        type: "video",
        src: "assets/projects/chassi-baja-sae/chassi-baja-apresentacao-3d.mp4",
        poster: "assets/projects/chassi-baja-sae/poster-turntable-3d.jpg",
        caption: "Visualização 3D rotacional (turntable) da gaiola de proteção tubular, assoalho e firewall"
      },
      {
        type: "image",
        src: "assets/projects/chassi-baja-sae/cover.jpg",
        caption: "Modelo CAD 3D isométrico no SolidWorks exibindo membros primários, secundários, firewall e assento do piloto"
      },
      {
        type: "image",
        src: "assets/projects/chassi-baja-sae/chassi-motor-traseira.jpg",
        caption: "Vista isométrica traseira destacando o berço estrutural e integração dimensional do conjunto motopropulsor"
      },
      {
        type: "image",
        src: "assets/projects/chassi-baja-sae/vista-lateral-tubular.jpg",
        caption: "Vista lateral ortográfica da gaiola evidenciando triangulação estrutural e zonas de proteção"
      },
      {
        type: "image",
        src: "assets/projects/chassi-baja-sae/vista-frontal-gaiola.jpg",
        caption: "Vista frontal e alinhamento geométrico dos arcos de proteção"
      },
      {
        type: "image",
        src: "assets/projects/chassi-baja-sae/render-estrutura-01.jpg",
        caption: "Renderização técnica 3D da estrutura tubular metálica"
      },
      {
        type: "image",
        src: "assets/projects/chassi-baja-sae/montagem-cabine-02.jpg",
        caption: "Estudo de embalagem interna e clearances do habitáculo do piloto"
      }
    ]
  },
  {
    id: "misturador-compostagem",
    code: "PRJ-09",
    categoryKey: "cad-mecanico",
    categoryLabel: "Projeto Mecânico & Manufatura Aditiva",
    title: "Misturador Mecânico para Compostagem Orgânica (PPGTecS)",
    subtitle: "Desenvolvimento conceitual, modelagem no Autodesk Inventor e prototipagem por manufatura aditiva para pesquisa de pós-graduação",
    context: "IFES · Bolsista PROPÓS / Apoio às Dissertações do PPGTecS",
    period: "2022 – 2024",
    role: "Projetista Mecânico & Prototipagem Rápida (Bolsista PROPÓS)",
    cover: "assets/projects/misturador-compostagem/cover.jpg",
    summary:
      "Concepção mecânica, modelagem 3D no Autodesk Inventor e prototipagem por impressão 3D de sistema misturador acionado por motor elétrico com redução para compostagem de resíduos orgânicos.",
    description:
      "Desenvolvido como bolsista do Programa Institucional de Apoio à Pós-Graduação Stricto Sensu (PROPÓS) no IFES, em suporte direto às dissertações do PPGTecS. O projeto abrangeu o desenvolvimento conceitual, modelagem paramétrica completa no Autodesk Inventor Professional (suporte transversal, carenagem protetora, acoplamento de motor elétrico com caixa de redução e geometria do impelidor de pás helicoidais/vazadas) e fabricação de protótipos funcionais via manufatura aditiva para validação experimental em reator de compostagem orgânica.",
    highlights: [
      "Desenvolvimento integral no Autodesk Inventor (montagens, subconjuntos de fixação, impelidor e caixa de proteção do motoredutor).",
      "Projeto orientado à manufatura aditiva (DFAM) permitindo iterações rápidas de geometria das pás misturadoras e validação em bancada.",
      "Suporte experimental direto às pesquisas de mestrado do PPGTecS (produção técnica registrada no Lattes, 2024)."
    ],
    tools: ["Autodesk Inventor", "Manufatura Aditiva (FDM)", "Projetos de Máquinas", "Prototipagem", "P&D Acadêmico"],
    media: [
      {
        type: "video",
        src: "assets/projects/misturador-compostagem/demonstracao-montagem-inventor.mp4",
        poster: "assets/projects/misturador-compostagem/poster-inventor-video.jpg",
        caption: "Inspeção interativa do conjunto completo e submontagens no Autodesk Inventor Professional"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cover.jpg",
        caption: "Montagem principal no Autodesk Inventor: barra estrutural de apoio, cilindro protetor e pás misturadoras"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cad-impelidor-01.jpg",
        caption: "Detalhe do conjunto impelidor e cubo central de acoplamento das pás para homogeneização de composto"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cad-impelidor-02.jpg",
        caption: "Vista inferior do impelidor destacando distribuição radial das pás e elementos de fixação"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cad-motor-reducao.jpg",
        caption: "Integração dimensional do motor elétrico com redução acoplado ao eixo do mecanismo"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cad-carenagem-motor.jpg",
        caption: "Carenagem estrutural projetada para proteção do motor contra umidade e particulados orgânicos"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cad-carcaca-completa-01.jpg",
        caption: "Conjunto encapsulado completo pronto para acoplamento no reator experimental de compostagem"
      },
      {
        type: "image",
        src: "assets/projects/misturador-compostagem/cad-conjunto-02.jpg",
        caption: "Vista auxiliar da estrutura de fixação transversal com abas laterais de travamento"
      }
    ]
  },
  {
    id: "valvula-guilhotina",
    code: "PRJ-10",
    categoryKey: "cad-mecanico",
    categoryLabel: "Projeto Mecânico & Cinemática CAD",
    title: "Válvula Guilhotina Manual para Sólidos Granulares",
    subtitle: "Concepção mecânica, montagem paramétrica em SolidWorks e animação cinemática de acionamento por fuso",
    context: "Projeto de Equipamentos Industriais · SolidWorks & Blender 3D",
    period: "Abril 2025",
    role: "Projetista Mecânico (Concepção, Modelagem 3D e Simulação Cinemática)",
    cover: "assets/projects/valvula-guilhotina/cover.jpg",
    summary:
      "Projeto mecânico detalhado de válvula guilhotina manual estruturada para controle e bloqueio de fluxo de granulados em silos, moegas e dutos industriais, com guias por roletes e fuso trapezoidal.",
    description:
      "Desenvolvida com foco em robustez estrutural, vedação e facilidade de fabricação/manutenção industrial, a válvula guilhotina utiliza chassi em perfis e chapas metálicas aparafusadas, lâmina deslizante apoiada sobre conjunto de roletes laterais com rolamentos (reduzindo o torque de acionamento sob carga de coluna de grãos) e mecanismo de translação por fuso roscado acionado por volante manual. O fluxo incluiu montagem paramétrica completa no SolidWorks e exportação para Blender 3D para estudo de materiais e animação funcional.",
    highlights: [
      "Sistema interno de guiamento da gaveta por roletes rolamentados distribuídos ao longo do curso, minimizando atrito e travamentos por particulados.",
      "Acionamento linear por volante ergonômico, fuso trapezoidal e castanha articulada fixada à lâmina de bloqueio.",
      "Flanges superior e inferior padronizados com furação perimetral para acoplamento modular em bocais de silos e transportadores."
    ],
    tools: ["SolidWorks", "Projetos de Máquinas", "Elementos de Máquinas", "Caldeiraria", "Blender 3D"],
    media: [
      {
        type: "video",
        src: "assets/projects/valvula-guilhotina/animacao-acionamento.mp4",
        poster: "assets/projects/valvula-guilhotina/poster-acionamento.jpg",
        caption: "Animação 3D do curso completo de abertura e fechamento da lâmina e rotação do volante/fuso"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cover.jpg",
        caption: "Vista isométrica inferior-frontal no SolidWorks destacando volante, fuso e roletes internos"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-isometrico-fechada.jpg",
        caption: "Montagem isométrica superior com flange de passagem e carenagem protetora do curso"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-corte-longitudinal.jpg",
        caption: "Corte longitudinal técnico evidenciando o acoplamento fuso-gaveta, batentes e alinhamento dos roletes"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-detalhe-fuso-roletes.jpg",
        caption: "Detalhe aproximado do fuso roscado, suporte intermediário em cantoneira e mancais dos roletes guia"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-vista-superior-fuso.jpg",
        caption: "Vista ortográfica superior revelando a simetria construtiva dos apoios rolamentados"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-isometrico-frontal.jpg",
        caption: "Perspectiva do conjunto fechado pronto para instalação em linha de transporte granular"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/cad-vista-lateral.jpg",
        caption: "Vista lateral ortográfica com distribuição dos fixadores estruturais"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/blender-viewport-materiais.jpg",
        caption: "Preparação de cena e atribuição de materiais técnicos por subconjunto no Blender 3D"
      },
      {
        type: "image",
        src: "assets/projects/valvula-guilhotina/blender-shading-estudo.jpg",
        caption: "Estudo de iluminação e sombreamento metálico da estrutura montada no Blender 3D"
      }
    ]
  },
  {
    id: "motor-combustao-cinematica",
    code: "PRJ-11",
    categoryKey: "cad-mecanico",
    categoryLabel: "Mecanismos & Cinemática CAD",
    title: "Conjunto Biela-Manivela e Pistões — Modelagem & Cinemática 3D",
    subtitle: "Modelagem paramétrica de árvore de manivelas, bielas, pistões e anéis com simulação cinemática do ciclo alternativo",
    context: "Engenharia Mecânica · Mecanismos e Elementos de Máquinas",
    period: "2024",
    role: "Modelagem Mecânica 3D & Rigging Cinemático",
    cover: "assets/projects/motor-combustao-cinematica/cover.jpg",
    summary:
      "Modelagem mecânica detalhada e animação cinemática sincronizada de conjunto bicilíndrico de árvore de manivelas, bielas bipartidas, pinos e pistões com canais de anéis de compressão e lubrificação.",
    description:
      "Projeto focado na precisão geométrica e restrições cinemáticas de mecanismos de conversão de movimento alternativo em rotativo (biela-manivela). Incluiu a modelagem individual de cada componente mecânico (virabrequim com contrapesos e flanges furados, capas de biela aparafusadas, pistões com alojamento de pino e anéis raspadores) e a vinculação cinemática em 3D para visualização didática e técnica do ciclo de funcionamento.",
    highlights: [
      "Modelagem detalhada de árvore de manivelas, bielas com capas parafusadas, pinos e pistões com anéis de segmento.",
      "Animação cinemática sincronizada reproduzindo com precisão as relações de curso, defasagem angular e articulação dos mancais.",
      "Renderização técnica limpa (clay render) para destaque de geometria, raios de concordância e detalhes construtivos."
    ],
    tools: ["CAD 3D", "Cinemática de Mecanismos", "Elementos de Máquinas", "Blender 3D"],
    media: [
      {
        type: "video",
        src: "assets/projects/motor-combustao-cinematica/animacao-cinematica-pistoes.mp4",
        poster: "assets/projects/motor-combustao-cinematica/poster-cinematica-01.jpg",
        caption: "Animação cinemática 3D do conjunto árvore de manivelas, bielas e pistões em operação contínua"
      },
      {
        type: "video",
        src: "assets/projects/motor-combustao-cinematica/ciclo-movimento-biela.mp4",
        poster: "assets/projects/motor-combustao-cinematica/poster-cinematica-02.jpg",
        caption: "Estudo em detalhe do ciclo de translação dos pistões e articulação no colo do virabrequim"
      },
      {
        type: "image",
        src: "assets/projects/motor-combustao-cinematica/cover.jpg",
        caption: "Renderização técnica isométrica do conjunto bicilíndrico montado"
      },
      {
        type: "image",
        src: "assets/projects/motor-combustao-cinematica/render-biela-manivela-01.jpg",
        caption: "Vista complementar destacando contrapesos do virabrequim e parafusos das capas de biela"
      },
      {
        type: "image",
        src: "assets/projects/motor-combustao-cinematica/render-biela-manivela-02.jpg",
        caption: "Detalhe construtivo dos pistões, canaletas de anéis e alojamento do pino"
      },
      {
        type: "image",
        src: "assets/projects/motor-combustao-cinematica/render-biela-manivela-03.jpg",
        caption: "Perspectiva de engenharia evidenciando simetria dos flanges de acoplamento"
      },
      {
        type: "image",
        src: "assets/projects/motor-combustao-cinematica/cad-viewport-01.jpg",
        caption: "Inspeção de topologia e restrições de montagem em viewport 3D"
      },
      {
        type: "image",
        src: "assets/projects/motor-combustao-cinematica/cad-viewport-02.jpg",
        caption: "Configuração dos vínculos mecânicos e eixos de rotação/translação"
      }
    ]
  },
  {
    id: "ventilador-centrifugo",
    code: "PRJ-12",
    categoryKey: "pbr-digital",
    categoryLabel: "Workflow CAD-to-PBR & Gêmeo Digital",
    title: "Ventilador Centrífugo Industrial — Pipeline CAD para Renderização PBR",
    subtitle: "Fluxo completo SolidWorks → Tratamento de Malha → UV Mapping no Blender → Texturização Física no Substance 3D",
    context: "Engenharia de Produto & Representação Digital de Alta Fidelidade",
    period: "Abril 2025",
    role: "Projetista Mecânico & Especialista em Visualização Técnica 3D / Gêmeos Digitais",
    cover: "assets/projects/ventilador-centrifugo/cover.jpg",
    summary:
      "Desenvolvimento de pipeline técnico integrando montagem mecânica de ventilador centrífugo industrial (voluta, dutos flangeados, transições de caldeiraria e motor WEG) à geração de ativo 3D PBR fotorrealista.",
    description:
      "Este projeto documenta a metodologia de engenharia visual aplicada ao desenvolvimento de gêmeos digitais de equipamentos industriais. A partir da montagem paramétrica em SolidWorks (voluta reforçada com nervuras, bocal de sucção, transições quadrado-redondo, curva em gomos flangeada, duto vertical e base metálica com motor elétrico WEG), executou-se o controle rigoroso de tesselação/malha (quads & tris) para exportação FBX, organização de subconjuntos e abertura de malha UV no Blender 3D, culminando na texturização baseada em física (PBR 4K — aço galvanizado, pintura eletrostática e desgaste realista) no Adobe Substance 3D Painter.",
    highlights: [
      "Integração sem perda geométrica entre CAD paramétrico de engenharia (SolidWorks) e motores de visualização em tempo real / fotorrealismo.",
      "Separação modular de subconjuntos de caldeiraria (transições, curvas segmentadas, flanges e carcaça espiral) com mapeamento UV dedicado.",
      "Texturização PBR 4K no Substance 3D Painter reproduzindo fielmente chapas galvanizadas, soldas, fixadores e motorização elétrica WEG."
    ],
    tools: ["SolidWorks", "Blender 3D", "Substance 3D Painter", "Caldeiraria", "Gêmeos Digitais", "PBR / UV Mapping"],
    media: [
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/cover.jpg",
        caption: "Renderização final fotorrealista (PBR) do conjunto ventilador centrífugo, base metálica e rede de dutos"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-conjunto-frontal.jpg",
        caption: "Vista global do equipamento destacando a proporção vertical da tubulação de recalque e bocal difusor"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-motor-weg-carcaca.jpg",
        caption: "Detalhe lateral do acionamento por motor elétrico WEG sobre cavalete metálico e transição flangeada"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-voluta-succao.jpg",
        caption: "Close-up da carcaça espiral (voluta) com nervuras estruturais radiais e flange de sucção"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-detalhe-bocal-curva.jpg",
        caption: "Detalhe de textura de chapa de aço galvanizado na curva em gomos e bocal retangular de descarga"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/render-componentes-dutos.jpg",
        caption: "Subconjuntos modulares de caldeiraria: transições quadrado-redondo, trecho reto e curva flangeada"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/cad-montagem-solidworks.jpg",
        caption: "Etapa 1 — Montagem mecânica paramétrica de alto nível modelada no SolidWorks"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/malha-exportacao-fbx.jpg",
        caption: "Etapa 2 — Controle de densidade poligonal (Quads & Triangles) e soldagem de vértices para exportação FBX"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/vista-explodida-subconjuntos.jpg",
        caption: "Etapa 3 — Vista explodida e organização hierárquica dos subconjuntos e elementos de fixação no Blender"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/mapeamento-uv-blender.jpg",
        caption: "Etapa 4 — Geração e empacotamento de mapas UV de alta densidade (conjunto motor WEG + base)"
      },
      {
        type: "image",
        src: "assets/projects/ventilador-centrifugo/texturizacao-pbr-substance.jpg",
        caption: "Etapa 5 — Criação de camadas de materiais físicos (metal, rugosidade e normais 4K) no Adobe Substance 3D Painter"
      }
    ]
  },

  /* ===================== 2. GÊMEOS DIGITAIS, CNC/CAM & VISUALIZAÇÃO TÉCNICA ===================== */
  {
    id: "digital-twins-unreserved",
    code: "PRJ-13",
    categoryKey: "pbr-digital",
    categoryLabel: "Gêmeos Digitais de Produto (Real-Time)",
    title: "Gêmeos Digitais de Produtos Real-Time PBR — Unreserved Inc.",
    subtitle: "Representação técnica tridimensional com rigor dimensional, materiais físicos (PBR) e otimização em tempo real",
    context: "Unreserved Inc. · Canadá (Colaboração Internacional Remota)",
    period: "2022 – 2024",
    role: "Representante Técnico em Gêmeos Digitais de Produto",
    cover: "assets/projects/digital-twins-unreserved/cover.jpg",
    summary:
      "Desenvolvimento de gêmeos digitais de produtos a partir de documentação técnica e especificações dimensionais para os setores mobiliário e imobiliário no Canadá, otimizados para desempenho em tempo real.",
    description:
      "Atuação em colaboração técnica remota com equipe baseada no Canadá no desenvolvimento de gêmeos digitais de produtos de alto rigor geométrico, dimensional e funcional. Cada ativo foi modelado diretamente a partir de plantas e fichas técnicas de fabricação, com definição de materiais baseada em critérios físicos (madeiras, metais, tecidos e couros PBR) e otimização de malha/texturas para renderização em tempo real, acelerando validação de conceitos e apoio à decisão técnica e comercial.",
    highlights: [
      "Fidelidade geométrica e dimensional rigorosa construída a partir de documentação técnica e especificações reais de produto.",
      "Texturização baseada em física (PBR) e otimização de ativos 3D para visualização interativa em tempo real sem perda visual.",
      "Alinhamento e entrega técnica remota em ambiente internacional (Canadá) durante 2 anos contínuos."
    ],
    tools: ["Blender 3D", "Substance 3D Painter", "Digital Twins", "Otimização Real-Time", "Materiais PBR"],
    media: [
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/cover.jpg",
        caption: "Renderização de validação fotorrealista de ativo mobiliário com fidelidade dimensional e materiais PBR"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/catalogo-pbr-01.jpg",
        caption: "Prancha técnica de catálogo — Gêmeos digitais de mobiliário em madeira, latão escovado e couro"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/catalogo-pbr-02.jpg",
        caption: "Prancha de ativos 3D otimizados para visualização interativa e apoio à decisão espacial"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/catalogo-pbr-03.jpg",
        caption: "Estudo de acabamento superficial, iluminação e coerência dimensional de conjunto"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/produto-realtime-01.jpg",
        caption: "Ativo otimizado real-time — Modelo 01"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/produto-realtime-02.jpg",
        caption: "Ativo otimizado real-time — Modelo 02"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/produto-realtime-03.jpg",
        caption: "Ativo otimizado real-time — Modelo 03"
      },
      {
        type: "image",
        src: "assets/projects/digital-twins-unreserved/produto-realtime-04.jpg",
        caption: "Ativo otimizado real-time — Modelo 04"
      }
    ]
  },
  {
    id: "usinagem-cnc-woodart",
    code: "PRJ-14",
    categoryKey: "cad-mecanico",
    categoryLabel: "Modelagem 3D & Usinagem CNC (CAM)",
    title: "Relevos 3D de Precisão & Usinagem CNC em Madeira (CAD/CAM)",
    subtitle: "Modelagem de alto-relevo 3D, geração de trajetórias de ferramenta e fresamento em router CNC",
    context: "Fabricação Digital · CAD/CAM & Fresamento CNC",
    period: "2023 – 2024",
    role: "Modelagem 3D de Relevos & Preparação para Usinagem CNC",
    cover: "assets/projects/usinagem-cnc-woodart/cover.jpg",
    summary:
      "Desenvolvimento de modelos 3D em baixo/alto-relevo com controle de profundidade e ângulos de saída voltados à fabricação direta por fresamento em router CNC em madeira maciça.",
    description:
      "Projeto de fabricação digital combinando modelagem de superfícies orgânicas e geométricas em relevo 3D com critérios práticos de manufatura subtrativa (restrições de diâmetro de fresa, profundidade de corte, ausência de contra-saídas e resolução de acabamento). As malhas geradas foram convertidas em percursos CAM e usinadas diretamente em router CNC sobre madeira.",
    highlights: [
      "Modelagem 3D de relevos de alta definição (emblemas HMLA, EGA e insígnias) adaptados às restrições geométricas de fresamento CNC 3 eixos.",
      "Validação do ciclo completo: modelo digital 3D → preparação de malha/relevo → execução física em router CNC (Inventables).",
      "Controle fino de acabamento superficial e transição de profundidade para redução de pós-processamento manual."
    ],
    tools: ["CAD/CAM", "Usinagem CNC", "Blender 3D", "Fabricação Digital", "Modelagem de Superfícies"],
    media: [
      {
        type: "video",
        src: "assets/projects/usinagem-cnc-woodart/usinagem-cnc-router-hmla.mp4",
        poster: "assets/projects/usinagem-cnc-woodart/poster-usinagem-cnc.jpg",
        caption: "Processo real de fresamento em router CNC (Inventables) executando o relevo 3D HMLA em madeira"
      },
      {
        type: "image",
        src: "assets/projects/usinagem-cnc-woodart/cover.jpg",
        caption: "Simulação/peça em madeira do relevo 3D HMLA pronto para fresamento"
      },
      {
        type: "image",
        src: "assets/projects/usinagem-cnc-woodart/relevo-3d-hmla-cad.jpg",
        caption: "Modelo digital 3D de alto-relevo HMLA evidenciando definição geométrica e controle de profundidade"
      },
      {
        type: "image",
        src: "assets/projects/usinagem-cnc-woodart/usinagem-ega-madeira.jpg",
        caption: "Relevo tridimensional EGA preparado em acabamento de madeira para fresamento CNC"
      },
      {
        type: "image",
        src: "assets/projects/usinagem-cnc-woodart/relevo-3d-ega-cad.jpg",
        caption: "Malha 3D sombreada do emblema EGA antes da geração de percursos CAM"
      },
      {
        type: "image",
        src: "assets/projects/usinagem-cnc-woodart/relevo-3d-patch-01.jpg",
        caption: "Modelo de relevo 3D em alta resolução — Insígnia detalhada (Vista 01)"
      },
      {
        type: "image",
        src: "assets/projects/usinagem-cnc-woodart/relevo-3d-patch-02.jpg",
        caption: "Modelo de relevo 3D em alta resolução — Verificação de volumes e ângulos de corte (Vista 02)"
      }
    ]
  },
  {
    id: "embalagens-estruturais-3d",
    code: "PRJ-15",
    categoryKey: "pbr-digital",
    categoryLabel: "Design Estrutural & Visualização 3D",
    title: "Embalagens Estruturais & Prototipagem Visual de Produtos",
    subtitle: "Modelagem estrutural de caixa em papelão ondulado (Paneleiras de Goiabeiras — Vitória/ES) e mockups 3D de embalagens flexíveis",
    context: "Desenvolvimento de Produto & Comunicação Visual Técnica",
    period: "2023 – 2024",
    role: "Modelagem Estrutural 3D & Renderização de Embalagens",
    cover: "assets/projects/embalagens-estruturais-3d/cover.jpg",
    summary:
      "Desenvolvimento estrutural 3D e renderização fotorrealista de embalagem dobrável em papelão ondulado para as Paneleiras de Goiabeiras (Vitória, ES), além de protótipos virtuais de embalagens flexíveis stand-up pouch.",
    description:
      "Aplicação de modelagem 3D de precisão e mapeamento gráfico ao desenvolvimento de embalagens. Inclui a modelagem de vincos, abas de encaixe, alças laterais e textura física de papelão ondulado para embalagem cultural das Paneleiras de Goiabeiras (Vitória-ES), bem como estudos de apresentação fotorrealista para embalagens flexíveis (stand-up pouch) com simulação de selagem térmica e acabamento fosco.",
    highlights: [
      "Modelagem estrutural fiel de dobras, encaixes e espessura real de papelão ondulado (caixa Paneleiras de Goiabeiras — Vitória, ES).",
      "Mapeamento UV preciso para aplicação de arte gráfica sem distorção nas faces e abas inclinadas.",
      "Prototipagem visual de embalagens flexíveis (stand-up pouch) para validação de produto antes da produção gráfica."
    ],
    tools: ["Blender 3D", "Design de Embalagens", "UV Mapping", "Renderização PBR"],
    media: [
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/cover.jpg",
        caption: "Embalagem estrutural em papelão ondulado — Paneleiras de Goiabeiras (Vitória, ES) com alça lateral e aba dobrável"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/caixa-paneleiras-02.jpg",
        caption: "Estudo de abertura e encaixe estrutural da caixa em papelão ondulado (Vista 02)"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/caixa-paneleiras-03.jpg",
        caption: "Detalhamento visual da arte gráfica aplicada sobre a superfície do papelão (Vista 03)"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/caixa-paneleiras-04.jpg",
        caption: "Apresentação em estúdio da embalagem montada (Vista 04)"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/caixa-paneleiras-05.jpg",
        caption: "Perspectiva de validação dimensional e proporção da embalagem (Vista 05)"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/embalagem-flexivel-01.jpg",
        caption: "Mockup 3D fotorrealista de embalagem flexível (stand-up pouch 1 kg) em múltiplas posições"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/embalagem-flexivel-02.jpg",
        caption: "Detalhe de selagem, dobra lateral e textura fosca de polímero laminado"
      },
      {
        type: "image",
        src: "assets/projects/embalagens-estruturais-3d/embalagem-flexivel-03.jpg",
        caption: "Composição comercial de validação de linha de embalagens flexíveis"
      }
    ]
  },

  /* ===================== 3. ESTUDOS COMPLEMENTARES DE HARD-SURFACE & CGI (SEGUNDO PLANO) ===================== */
  {
    id: "yashica-gsn35-pbr",
    code: "PRJ-16",
    categoryKey: "pbr-digital",
    categoryLabel: "Estudo Hard-Surface & Render PBR",
    title: "Câmera Clássica Yashica GSN35 — Modelagem Hard-Surface & PBR",
    subtitle: "Estudo complementar de precisão geométrica hard-surface, óptica de lentes e texturização metálica/couro em Blender e Substance",
    context: "Estudo Técnico de Visualização 3D · Portfólio Behance",
    period: "2024",
    role: "Modelagem Hard-Surface 3D, Shaders Ópticos & Lookdev",
    cover: "assets/projects/yashica-gsn35-pbr/cover.jpg",
    summary:
      "Recriação digital hard-surface da câmera telemétrica clássica Yashica Electro 35 GSN, explorando precisão de recartilhados metálicos, vidro óptico multicamadas e shaders físicos de revestimento.",
    description:
      "Projeto complementar voltado ao aprimoramento de técnicas de modelagem hard-surface e lookdev utilizadas na visualização de produtos industriais. Reproduz com fidelidade os seletores recartilhados, visor telemétrico, gravações em baixo-relevo, anéis da objetiva Yashinon DX e contraste entre alumínio escovado e revestimento texturizado.",
    highlights: [
      "Modelagem hard-surface de alta precisão (seletores recartilhados, engates metálicos, visor e anéis concêntricos da objetiva).",
      "Materiais PBR realistas simulando metal anodizado, gravação tipográfica, couro texturizado e refração em lentes ópticas.",
      "Publicado em galeria dedicada no Behance (Yashica GSN35)."
    ],
    tools: ["Blender 3D", "Substance 3D Painter", "Hard-Surface", "Renderização PBR"],
    media: [
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/cover.jpg",
        caption: "Render principal em estúdio da Yashica GSN35 evidenciando metal escovado, revestimento texturizado e objetiva"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-02.jpg",
        caption: "Estudo de iluminação e detalhe dos comandos superiores"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-03.jpg",
        caption: "Close-up de materiais metálicos, gravações e visor telemétrico"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-04.jpg",
        caption: "Detalhe da objetiva Yashinon DX e reflexos ópticos em vidro"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-05.jpg",
        caption: "Perspectiva traseira e ergonomia dos mecanismos de avanço"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-06.jpg",
        caption: "Vista complementar de acabamento superficial e micro-rugosidade"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-07.jpg",
        caption: "Enquadramento de detalhe mecânico dos seletores recartilhados"
      },
      {
        type: "image",
        src: "assets/projects/yashica-gsn35-pbr/yashica-vista-08.jpg",
        caption: "Render final de composição e equilíbrio tonal"
      }
    ]
  },
  {
    id: "acervo-cgi-escultura-3d",
    code: "PRJ-17",
    categoryKey: "pbr-digital",
    categoryLabel: "Acervo Complementar · Escultura 3D & CGI",
    title: "Acervo Complementar — Escultura Digital 3D & Computação Gráfica",
    subtitle: "Trabalhos autorais de escultura 3D, iluminação e animação no Blender (incluindo obra registrada no Lattes: Augusto Ruschi)",
    context: "Produção Artística & Computação Gráfica (Acervo Secundário)",
    period: "2021 – 2023",
    role: "Escultura Digital 3D, Texturização e Animação (Blender)",
    cover: "assets/projects/acervo-cgi-escultura-3d/cover.jpg",
    summary:
      "Seleção complementar de estudos autorais em escultura digital, iluminação e computação gráfica no Blender — reunindo a obra 'Augusto Ruschi - Um Trovador dos Colibris' (registrada no Lattes) e estudos de personagens.",
    description:
      "Acervo complementar que reúne projetos autorais em computação gráfica e escultura orgânica 3D desenvolvidos no Blender como extensão criativa da atuação técnica em modelagem tridimensional. Inclui o busto digital 'Augusto Ruschi - Um Trovador dos Colibris' (Produção Artística registrada no Currículo Lattes, 2021 — Concurso Jornada Científica FAESA), além dos estudos de estilização, shaders e animação 'TON', 'Spider Poison', 'Gomie' e 'Trago à Vida'.",
    highlights: [
      "Obra 'Augusto Ruschi - Um Trovador dos Colibris' (2021): escultura facial 3D baseada em referências históricas, registrada no Currículo Lattes.",
      "Exploração de escultura orgânica, iluminação volumétrica, shaders procedurais e animação em Blender 3D."
    ],
    tools: ["Blender 3D", "Escultura Digital", "Computação Gráfica", "Iluminação & Lookdev"],
    media: [
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/cover.jpg",
        caption: "Augusto Ruschi — Um Trovador dos Colibris (2021): escultura digital 3D em homenagem ao naturalista capixaba (registrada no Lattes)"
      },
      {
        type: "video",
        src: "assets/projects/acervo-cgi-escultura-3d/turntable-augusto-ruschi.mp4",
        poster: "assets/projects/acervo-cgi-escultura-3d/poster-augusto.jpg",
        caption: "Turntable 3D da escultura 'Augusto Ruschi — Um Trovador dos Colibris'"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/augusto-ruschi-02.jpg",
        caption: "Augusto Ruschi — Estudo complementar de iluminação e textura escultórica"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/personagem-ton-01.jpg",
        caption: "Estudo de personagem estilizado e iluminação cênica — TON (2023)"
      },
      {
        type: "video",
        src: "assets/projects/acervo-cgi-escultura-3d/animacao-personagem-ton.mp4",
        poster: "assets/projects/acervo-cgi-escultura-3d/poster-ton.jpg",
        caption: "Animação curta de personagem e simulação de luz — TON"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/spider-poison-01.jpg",
        caption: "Estudo de modelagem e renderização conceitual — Spider Poison (01)"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/spider-poison-02.jpg",
        caption: "Estudo de iluminação e materiais — Spider Poison (02)"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/personagem-gomie.jpg",
        caption: "Estudo de escultura estilizada e render — Gomie"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/trago-a-vida.jpg",
        caption: "Composição conceitual em 4K — Trago à Vida"
      },
      {
        type: "image",
        src: "assets/projects/acervo-cgi-escultura-3d/escultura-abobora.jpg",
        caption: "Estudo de escultura orgânica e texturização no Blender"
      }
    ]
  }
];

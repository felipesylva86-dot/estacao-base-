(function () {
  const DEFAULT_DATA = {
    meta: {
      versao: "1.0",
      formato: "certo_errado",
      questoes_por_simulado: 45,
      questoes_por_materia: 15,
      minimo_aprovacao_percentual: 70
    },
    classes: {
      C: {
        titulo: "Classe C",
        materias: [
          {
            id: "legislacao",
            nome: "Legislação de Telecomunicações",
            questoes: [
              { id: "C-LEG-01", enunciado: "O Certificado de Operador de Estação de Radioamador (COER) é obrigatório para operar estação de radioamador no Brasil.", resposta: true, explicacao: "Para operar legalmente uma estação de radioamador, o operador deve possuir o COER compatível com a classe da estação." },
              { id: "C-LEG-02", enunciado: "O radioamador Classe C pode operar em todas as faixas de HF destinadas exclusivamente à Classe A com potência máxima de 1.500 W.", resposta: false, explicacao: "A Classe C possui restrições de faixas e limites de potência inferiores aos da Classe A." },
              { id: "C-LEG-03", enunciado: "É vedada a transmissão de música, propaganda comercial ou mensagens de caráter político-partidário nas faixas de radioamador.", resposta: true, explicacao: "O Serviço de Radioamador não tem fins comerciais nem de radiodifusão, sendo proibida a transmissão de música ou propaganda." },
              { id: "C-LEG-04", enunciado: "O indicativo de chamada deve ser transmitido no início e no fim de cada comunicado, bem como em intervalos regulares durante transmissões prolongadas.", resposta: true, explicacao: "A identificação periódica da estação pelo indicativo consignado pela Anatel é obrigatória." },
              { id: "C-LEG-05", enunciado: "Qualquer cidadão sem licença pode transmitir nas faixas de VHF de radioamador desde que utilize potência inferior a 5 Watts.", resposta: false, explicacao: "Mesmo em baixa potência, a transmissão nas faixas de radioamador exige licença e indicativo da Anatel." },
              { id: "C-LEG-06", enunciado: "Em situações de emergência ou calamidade pública, o radioamador pode colaborar com órgãos de defesa civil na transmissão de mensagens de socorro.", resposta: true, explicacao: "O apoio em comunicações de emergência e defesa civil é uma das finalidades reconhecidas do radioamadorismo." },
              { id: "C-LEG-07", enunciado: "O prefixo PY2 pertence aos radioamadores Classe A e B licenciados no estado de São Paulo, enquanto PU2 identifica a Classe C no mesmo estado.", resposta: true, explicacao: "No Brasil, o prefixo PU identifica estações da Classe C e PY identifica estações das Classes A e B; o algarismo 2 corresponde a São Paulo." },
              { id: "C-LEG-08", enunciado: "O licenciamento de estação de radioamador dispensa o pagamento de taxas de fiscalização (TFI/TFF) previstas na legislação.", resposta: false, explicacao: "As estações de telecomunicações estão sujeitas às taxas previstas na legislação vigente da Anatel." },
              { id: "C-LEG-09", enunciado: "É permitido emprestar o próprio indicativo de chamada a outra pessoa não habilitada para que opere sozinha a estação.", resposta: false, explicacao: "O indicativo é pessoal e intransferível; terceiros não habilitados não podem operar de forma autônoma." },
              { id: "C-LEG-10", enunciado: "A alteração de endereço fixo da estação de radioamador deve ser comunicada ou atualizada junto à Anatel.", resposta: true, explicacao: "Os dados cadastrais e de localização da estação licenciada devem ser mantidos atualizados perante a agência." },
              { id: "C-LEG-11", enunciado: "Equipamentos transceptores utilizados por radioamadores não precisam atender aos requisitos técnicos de emissão espúria e ocupação de faixa.", resposta: false, explicacao: "Os equipamentos devem respeitar os limites técnicos de pureza espectral e evitar interferências prejudiciais." },
              { id: "C-LEG-12", enunciado: "A faixa de 2 metros (144 MHz a 148 MHz) está disponível para operação de radioamadores Classe C.", resposta: true, explicacao: "A faixa de VHF de 144 a 148 MHz é uma das principais faixas autorizadas para a Classe C." },
              { id: "C-LEG-13", enunciado: "O sigilo das comunicações deve ser respeitado, não sendo permitido divulgar conteúdo de mensagens alheias captadas acidentalmente fora do serviço.", resposta: true, explicacao: "A legislação de telecomunicações protege o sigilo das comunicações não destinadas ao público em geral." },
              { id: "C-LEG-14", enunciado: "Para progredir da Classe C para a Classe B, o radioamador não precisa realizar nenhum novo exame nem cumprir requisitos regulamentares.", resposta: false, explicacao: "A promoção de classe exige aprovação nas provas correspondentes (incluindo CW para Classe B) e requisitos da norma." },
              { id: "C-LEG-15", enunciado: "O Serviço de Radioamador é definido como serviço de radiocomunicação destinado ao treinamento próprio, intercomunicação e investigações técnicas sem fins lucrativos.", resposta: true, explicacao: "Essa é a definição clássica do Serviço de Radioamador na regulamentação nacional e internacional." },
              { id: "C-LEG-16", enunciado: "É permitido utilizar códigos secretos ou cifras para ocultar o significado das transmissões em comunicados rotineiros de radioamador.", resposta: false, explicacao: "As transmissões devem ser feitas em linguagem clara (ou códigos internacionais reconhecidos como o Código Q), sendo vedada criptografia para ocultar conteúdo." }
            ]
          },
          {
            id: "tecnica_etica",
            nome: "Técnica e Ética Operacional",
            questoes: [
              { id: "C-TEC-01", enunciado: "No Código Q, a expressão QTH significa o endereço ou a localização geográfica da estação.", resposta: true, explicacao: "QTH indica a localização/posição da estação." },
              { id: "C-TEC-02", enunciado: "No Código Q, QRM refere-se a ruído atmosférico ou estática natural, enquanto QRN indica interferência causada por outra estação.", resposta: false, explicacao: "É o inverso: QRM é interferência de outras estações/equipamentos (man-made) e QRN é ruído atmosférico/estática natural." },
              { id: "C-TEC-03", enunciado: "Antes de iniciar uma chamada em uma frequência ou repetidora, o operador deve escutar por alguns instantes para verificar se a frequência está livre.", resposta: true, explicacao: "Escutar antes de transmitir evita atropelar comunicados em andamento e é regra básica de ética operacional." },
              { id: "C-TEC-04", enunciado: "No relatório de sinal RST, o dígito R indica inteligibilidade (legibilidade) de 1 a 5, e o dígito S indica intensidade do sinal de 1 a 9.", resposta: true, explicacao: "R = Readability (1 a 5), S = Strength (1 a 9) e T = Tone (1 a 9, usado em CW/modos digitais)." },
              { id: "C-TEC-05", enunciado: "Em operação via repetidora, deve-se manter o PTT pressionado sem pausas entre os câmbios para impedir que outros colegas entrem na conversa.", resposta: false, explicacao: "Deve-se deixar um breve intervalo entre os câmbios (break) para permitir o desarme da repetidora e o ingresso de outras estações ou chamadas de emergência." },
              { id: "C-TEC-06", enunciado: "A sigla CQ significa chamada geral dirigida a qualquer estação que esteja na escuta.", resposta: true, explicacao: "CQ é o convite padrão para iniciar contato com qualquer estação disponível." },
              { id: "C-TEC-07", enunciado: "No alfabeto fonético internacional (ITU), a letra K é soletrada como 'Kilo' e a letra P como 'Papa'.", resposta: true, explicacao: "K = Kilo e P = Papa no alfabeto fonético internacional adotado pela UIT/Anatel." },
              { id: "C-TEC-08", enunciado: "QRT significa 'vou aumentar a potência de transmissão' e QRP significa 'estou encerrando as transmissões'.", resposta: false, explicacao: "QRT significa parar/encerrar transmissão e QRP significa reduzir potência / operação em baixa potência." },
              { id: "C-TEC-09", enunciado: "A hora padrão utilizada internacionalmente nos registros de comunicados (logbook) de radioamador é o horário UTC (Tempo Universal Coordenado).", resposta: true, explicacao: "O uso do horário UTC evita confusão entre fusos horários distintos nos contatos nacionais e internacionais." },
              { id: "C-TEC-10", enunciado: "A expressão QSL indica confirmação de recebimento ou cartão/registro que comprova um comunicado realizado.", resposta: true, explicacao: "QSL significa 'entendido/confirmado' e também nomeia o cartão de confirmação de QSO." },
              { id: "C-TEC-11", enunciado: "Quando uma estação declara 'BREAK' ou emergência em uma frequência ocupada, as demais estações devem dar prioridade imediata à chamada.", resposta: true, explicacao: "Chamadas de emergência têm prioridade absoluta sobre qualquer comunicado rotineiro." },
              { id: "C-TEC-12", enunciado: "Em fonia FM na faixa de 2 metros, o desvio (shift) padrão mais comum das repetidoras é de 600 kHz (0,600 MHz).", resposta: true, explicacao: "Em VHF (144–148 MHz), o deslocamento padrão entre TX e RX das repetidoras é ±600 kHz." },
              { id: "C-TEC-13", enunciado: "A sigla '73' significa 'abraços / saudações cordiais' no encerramento de um contato entre radioamadores.", resposta: true, explicacao: "73 é a saudação tradicional de despedida no radioamadorismo." },
              { id: "C-TEC-14", enunciado: "Tom subaudível CTCSS serve para aumentar a potência de saída do transmissor em dB.", resposta: false, explicacao: "O tom CTCSS é um sinal subaudível usado para abrir/filtrar o silenciador (squelch) de repetidoras ou grupos, sem alterar a potência de RF." },
              { id: "C-TEC-15", enunciado: "QSY significa mudar de frequência ou passar para outro canal de operação.", resposta: true, explicacao: "QSY indica mudança de frequência." },
              { id: "C-TEC-16", enunciado: "Operar em simplex significa transmitir e receber na mesma frequência, sem o uso de repetidora.", resposta: true, explicacao: "Na operação simplex, TX e RX ocorrem na mesma frequência diretamente entre as estações." }
            ]
          },
          {
            id: "eletronica",
            nome: "Eletricidade e Eletrônica Básica",
            questoes: [
              { id: "C-ELE-01", enunciado: "Pela Lei de Ohm, em um circuito puramente resistivo, a tensão (V) é igual ao produto da corrente (I) pela resistência (R).", resposta: true, explicacao: "A Lei de Ohm estabelece que V = R × I." },
              { id: "C-ELE-02", enunciado: "A unidade de medida da frequência no Sistema Internacional é o Hertz (Hz), que equivale a um ciclo por segundo.", resposta: true, explicacao: "1 Hz corresponde a 1 ciclo por segundo." },
              { id: "C-ELE-03", enunciado: "A relação entre comprimento de onda (λ) em metros e frequência (f) em MHz no espaço livre é aproximadamente λ = 300 / f.", resposta: true, explicacao: "Como a velocidade da luz é ~300.000 km/s, λ (m) ≈ 300 / f (MHz)." },
              { id: "C-ELE-04", enunciado: "Um cabo coaxial com impedância característica de 50 Ohms deve ser conectado a uma antena de 50 Ohms para minimizar a ROE (SWR).", resposta: true, explicacao: "O casamento de impedâncias (50 Ω com 50 Ω) minimiza ondas estacionárias e maximiza a transferência de potência." },
              { id: "C-ELE-05", enunciado: "Uma ROE (Relação de Ondas Estacionárias) de 10:1 indica casamento perfeito entre transmissor e antena.", resposta: false, explicacao: "O casamento ideal corresponde a ROE 1:1; valores elevados como 10:1 indicam descasamento grave e alta potência refletida." },
              { id: "C-ELE-06", enunciado: "O diodo semicondutor conduz corrente elétrica facilmente em apenas um sentido (polarização direta), bloqueando no sentido inverso.", resposta: true, explicacao: "Essa propriedade torna o diodo essencial em circuitos retificadores." },
              { id: "C-ELE-07", enunciado: "Dois resistores de 100 Ohms ligados em paralelo resultam em uma resistência equivalente de 200 Ohms.", resposta: false, explicacao: "Dois resistores iguais de 100 Ω em paralelo resultam na metade: 50 Ω." },
              { id: "C-ELE-08", enunciado: "O fusível deve ser instalado em série com a alimentação do equipamento para interromper o circuito em caso de sobrecorrente.", resposta: true, explicacao: "Ligado em série, o fusível abre o circuito quando a corrente ultrapassa seu limite nominal." },
              { id: "C-ELE-09", enunciado: "A potência elétrica (P) em corrente contínua pode ser calculada multiplicando a tensão (V) pela corrente (I).", resposta: true, explicacao: "P = V × I (em Watts)." },
              { id: "C-ELE-10", enunciado: "O capacitor armazena energia na forma de campo eletrostático entre suas placas e bloqueia a passagem de corrente contínua em regime permanente.", resposta: true, explicacao: "Capacitores bloqueiam CC após carregados e permitem a passagem de sinais alternados conforme a frequência." },
              { id: "C-ELE-11", enunciado: "A frequência de 146 MHz possui comprimento de onda aproximado de 2 metros.", resposta: true, explicacao: "300 / 146 ≈ 2,05 metros, razão pela qual a faixa é chamada de banda de 2 metros." },
              { id: "C-ELE-12", enunciado: "O wattímetro direcional permite medir tanto a potência direta (forward) quanto a potência refletida (reflected) em uma linha de transmissão.", resposta: true, explicacao: "Com as leituras direta e refletida, avalia-se o desempenho da antena e a ROE." },
              { id: "C-ELE-13", enunciado: "A corrente alternada (CA) da rede elétrica residencial brasileira tem frequência nominal de 60 Hz.", resposta: true, explicacao: "No Brasil, a rede elétrica opera em 60 Hz." },
              { id: "C-ELE-14", enunciado: "Uma antena dipolo de meia onda para 146 MHz mede aproximadamente 10 metros de ponta a ponta.", resposta: false, explicacao: "Meia onda em 146 MHz corresponde a cerca de 1 metro (~0,98 m considerando o fator de velocidade), não 10 metros." },
              { id: "C-ELE-15", enunciado: "O aterramento adequado da estação contribui para a segurança contra choques elétricos e reduz interferências de RF.", resposta: true, explicacao: "O aterramento protege o operador e os equipamentos e ajuda na estabilidade do sistema irradiante." },
              { id: "C-ELE-16", enunciado: "Um multímetro ajustado na escala de corrente (amperímetro) deve ser conectado em paralelo diretamente nos polos de uma bateria de 12 V.", resposta: false, explicacao: "Amperímetros têm baixíssima resistência interna e devem ser ligados em série com a carga; ligar em paralelo na bateria causa curto-circuito." }
            ]
          }
        ]
      },
      B: {
        titulo: "Classe B",
        materias: [
          {
            id: "legislacao",
            nome: "Legislação de Telecomunicações",
            questoes: [
              { id: "B-LEG-01", enunciado: "O radioamador Classe B recebe indicativo com prefixo PY (ou equivalente da série da Classe B/A) e tem acesso ampliado a faixas de HF em relação à Classe C.", resposta: true, explicacao: "A promoção para Classe B amplia o acesso às faixas de HF e atribui prefixo da série PY." },
              { id: "B-LEG-02", enunciado: "Para obter o COER Classe B, o candidato da Classe C deve comprovar aprovação em exame de recepção e transmissão auditiva de sinais em Código Morse (CW).", resposta: true, explicacao: "O exame prático de telegrafia (CW) é requisito regulamentar para habilitação na Classe B." }
            ]
          },
          {
            id: "tecnica_etica",
            nome: "Técnica, Ética e CW",
            questoes: [
              { id: "B-TEC-01", enunciado: "Em telegrafia (CW), a duração de um traço equivale a três vezes a duração de um ponto.", resposta: true, explicacao: "Padrão internacional de temporização Morse: traço = 3 pontos; espaço entre elementos = 1 ponto; entre letras = 3 pontos." },
              { id: "B-TEC-02", enunciado: "Na banda lateral única (SSB), utiliza-se convencionalmente LSB abaixo de 10 MHz (como em 40 m e 80 m) e USB acima de 10 MHz (como em 20 m, 15 m e 10 m).", resposta: true, explicacao: "Convenção operacional mundial em HF: LSB abaixo de 10 MHz e USB acima de 10 MHz." }
            ]
          },
          {
            id: "eletronica",
            nome: "Eletricidade, Eletrônica e Propagação",
            questoes: [
              { id: "B-ELE-01", enunciado: "A propagação ionosférica (ondas celestes) permite comunicados a longas distâncias em HF graças à reflexão/refração nas camadas da ionosfera.", resposta: true, explicacao: "As camadas D, E e F da ionosfera refratam ondas de HF de volta à Terra, permitindo DX." },
              { id: "B-ELE-02", enunciado: "Um ganho de +3 dB corresponde aproximadamente a dobrar a potência do sinal.", resposta: true, explicacao: "10 × log10(2) ≈ 3,01 dB, portanto +3 dB equivale a dobrar a potência." }
            ]
          }
        ]
      },
      A: {
        titulo: "Classe A",
        materias: [
          {
            id: "legislacao",
            nome: "Legislação de Telecomunicações",
            questoes: [
              { id: "A-LEG-01", enunciado: "A Classe A confere ao radioamador a plenitude de faixas, modos e limites máximos de potência previstos na regulamentação brasileira.", resposta: true, explicacao: "A Classe A é a categoria máxima do radioamadorismo no Brasil." },
              { id: "A-LEG-02", enunciado: "Mesmo na Classe A, o radioamador deve respeitar a potência máxima permitida em cada subfaixa e evitar qualquer interferência prejudicial.", resposta: true, explicacao: "Os limites do plano de bandas e potência valem para todas as classes." }
            ]
          },
          {
            id: "tecnica_etica",
            nome: "Técnica e Ética Operacional",
            questoes: [
              { id: "A-TEC-01", enunciado: "Em operação DX com pile-up em split, a estação DX transmite em uma frequência e escuta as chamadas em uma janela de frequências separada (UP).", resposta: true, explicacao: "Operar em split evita que as chamadas cubram a transmissão da estação DX." },
              { id: "A-TEC-02", enunciado: "O balun 1:1 tem como função principal casar uma linha coaxial desbalanceada a uma antena dipolo balanceada, reduzindo correntes de modo comum na malha.", resposta: true, explicacao: "O balun (balanced-to-unbalanced) faz a transição correta entre cabo coaxial e dipolo." }
            ]
          },
          {
            id: "eletronica",
            nome: "Eletrônica e Propagação Avançada",
            questoes: [
              { id: "A-ELE-01", enunciado: "A Frequência Máxima Utilizável (MUF) representa a maior frequência que pode ser refletida pela ionosfera entre dois pontos em determinado horário.", resposta: true, explicacao: "Acima da MUF, o sinal atravessa a ionosfera em vez de retornar à Terra." },
              { id: "A-ELE-02", enunciado: "Em um circuito ressonante série LC na frequência de ressonância, a reatância indutiva (XL) se iguala em módulo à reatância capacitiva (XC).", resposta: true, explicacao: "Na ressonância, XL = XC e a impedância resultante é puramente resistiva." }
            ]
          }
        ]
      }
    }
  };

  let bankData = DEFAULT_DATA;
  let selectedClass = "C";
  let currentExam = [];
  let userAnswers = {};
  let submitted = false;
  let loadingBank = false;

  function ensureSimCss() {
    if (document.getElementById("simulado-anatel-css")) return;
    const st = document.createElement("style");
    st.id = "simulado-anatel-css";
    st.textContent = `
      .anatel-box{background:var(--s1,#102747);border:1px solid var(--ln,#315477);border-radius:14px;padding:14px;margin-top:8px;color:var(--tx,#f1f5fb)}
      .anatel-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:10px}
      .anatel-tabs{display:flex;gap:6px;flex-wrap:wrap}
      .anatel-cls{padding:8px 14px;border-radius:10px;border:1px solid #496b91;background:#08182f;color:#f1f5fb;font:700 13px/1 "IBM Plex Sans",sans-serif;cursor:pointer}
      .anatel-cls.active{background:#ff8c32;border-color:#ff8c32;color:#08182f}
      .anatel-btn{padding:10px 15px;border-radius:10px;border:1px solid #ff8c32;background:#ff8c32;color:#08182f;font:700 13px/1.1 "IBM Plex Sans",sans-serif;cursor:pointer}
      .anatel-btn.sec{background:transparent;color:#f1f5fb;border-color:#496b91}
      .anatel-mat{margin-top:14px;border-top:1px solid #29486b;padding-top:12px}
      .anatel-mat-hdr{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
      .anatel-badge{padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(255,200,87,.14);color:#ffc857;border:1px solid rgba(255,200,87,.45)}
      .anatel-badge.ok{background:rgba(101,201,154,.16);color:#65c99a;border-color:rgba(101,201,154,.5)}
      .anatel-badge.bad{background:rgba(255,107,107,.16);color:#ff8585;border-color:rgba(255,107,107,.5)}
      .anatel-q{background:#08182f;border:1px solid #29486b;border-radius:12px;padding:12px;margin-bottom:10px}
      .anatel-q-top{font-size:11px;font-weight:700;color:#ffc857;margin-bottom:5px;display:flex;justify-content:space-between}
      .anatel-q-txt{font-size:14px;line-height:1.45;margin-bottom:10px}
      .anatel-opts{display:flex;gap:8px}
      .anatel-opt{flex:1;padding:9px 10px;border-radius:9px;border:1px solid #496b91;background:#102747;color:#f1f5fb;font:700 13px/1 "IBM Plex Sans",sans-serif;cursor:pointer;text-align:center}
      .anatel-opt.sel{border-color:#ffc857;background:rgba(255,200,87,.2);color:#ffc857}
      .anatel-opt.right{border-color:#65c99a;background:rgba(101,201,154,.22);color:#65c99a}
      .anatel-opt.wrong{border-color:#ff6b6b;background:rgba(255,107,107,.22);color:#ff8585}
      .anatel-exp{margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,.04);font-size:12px;line-height:1.4;color:#d6e4f7}
      .anatel-summary{background:#08182f;border:1px solid #ffc857;border-radius:12px;padding:12px;margin-top:12px}
    `;
    document.head.appendChild(st);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  async function loadLatestBank() {
    if (loadingBank) return;
    loadingBank = true;
    try {
      const res = await fetch("questoes-coer.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && json.classes) {
          bankData = json;
        }
      }
    } catch (_) {}
    finally {
      loadingBank = false;
    }
  }

  function buildExamForClass(clsKey) {
    const clsObj = bankData.classes[clsKey] || bankData.classes["C"];
    const baseC = bankData.classes["C"];
    const perMat = bankData.meta?.questoes_por_materia || 15;

    return clsObj.materias.map((mat, idx) => {
      let pool = (mat.questoes || []).slice();
      if (pool.length < perMat && clsKey !== "C" && baseC && baseC.materias[idx]) {
        const extra = baseC.materias[idx].questoes || [];
        pool = pool.concat(extra);
      }
      const picked = shuffle(pool).slice(0, perMat);
      return {
        id: mat.id,
        nome: mat.nome,
        questoes: picked
      };
    });
  }

  function startNewExam() {
    currentExam = buildExamForClass(selectedClass);
    userAnswers = {};
    submitted = false;
    renderExam();
  }

  function selectClass(clsKey) {
    selectedClass = clsKey;
    startNewExam();
  }

  function answer(qid, val) {
    if (submitted) return;
    userAnswers[qid] = val;
    renderExam();
  }

  function finishExam() {
    submitted = true;
    saveHistory();
    renderExam();
  }

  function saveHistory() {
    try {
      const hist = JSON.parse(localStorage.getItem("coer_anatel_hist") || "[]");
      const stats = computeResults();
      hist.unshift({
        data: new Date().toLocaleString("pt-BR"),
        classe: selectedClass,
        acertos: stats.totalRight,
        total: stats.totalQuestions,
        aprovado: stats.approvedAll
      });
      localStorage.setItem("coer_anatel_hist", JSON.stringify(hist.slice(0, 15)));
    } catch (_) {}
  }

  function computeResults() {
    const minPct = bankData.meta?.minimo_aprovacao_percentual || 70;
    let totalRight = 0;
    let totalQuestions = 0;
    let approvedAll = true;

    const bySubject = currentExam.map(mat => {
      let right = 0;
      mat.questoes.forEach(q => {
        totalQuestions++;
        if (userAnswers[q.id] === q.resposta) {
          right++;
          totalRight++;
        }
      });
      const pct = mat.questoes.length ? Math.round((right / mat.questoes.length) * 100) : 0;
      const passed = pct >= minPct;
      if (!passed) approvedAll = false;
      return { nome: mat.nome, right, total: mat.questoes.length, pct, passed };
    });

    return { totalRight, totalQuestions, approvedAll, bySubject, minPct };
  }

  function renderExam() {
    const root = document.getElementById("anatelSimRoot");
    if (!root) return;

    const totalAnswered = Object.keys(userAnswers).length;
    const totalQs = currentExam.reduce((acc, m) => acc + m.questoes.length, 0);
    const results = submitted ? computeResults() : null;

    let html = `
      <div class="anatel-box">
        <div class="anatel-bar">
          <div>
            <div style="font-weight:800;font-size:16px">Simulado Oficial COER — ${totalQs} Questões (Certo / Errado)</div>
            <div style="font-size:12px;opacity:.8;margin-top:2px">Separado por matéria • Banco atualizado via <code>questoes-coer.json</code></div>
          </div>
          <div class="anatel-tabs">
            ${["C", "B", "A"].map(c => `
              <button type="button" class="anatel-cls ${selectedClass === c ? "active" : ""}" onclick="SimuladoAnatel.selectClass('${c}')">Classe ${c}</button>
            `).join("")}
          </div>
        </div>

        <div class="anatel-bar">
          <span class="anatel-badge">Respondidas: ${totalAnswered}/${totalQs}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="anatel-btn sec" onclick="SimuladoAnatel.reloadAndStart()">Atualizar banco e sortear 45</button>
            <button type="button" class="anatel-btn" onclick="SimuladoAnatel.finish()">Corrigir Simulado</button>
          </div>
        </div>
    `;

    if (results) {
      html += `
        <div class="anatel-summary">
          <div style="font-weight:800;font-size:15px;color:${results.approvedAll ? "#65c99a" : "#ff8585"}">
            ${results.approvedAll ? "APROVADO EM TODAS AS MATÉRIAS!" : "REPROVADO — É necessário atingir " + results.minPct + "% em cada matéria"}
          </div>
          <div style="font-size:13px;margin-top:4px">Total geral: <b>${results.totalRight}/${results.totalQuestions}</b> acertos</div>
          <div style="margin-top:8px;display:grid;gap:6px">
            ${results.bySubject.map(s => `
              <div style="display:flex;justify-content:space-between;font-size:12px">
                <span>${s.nome}</span>
                <span class="anatel-badge ${s.passed ? "ok" : "bad"}">${s.right}/${s.total} (${s.pct}%)</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    let qNum = 0;
    currentExam.forEach((mat, mIdx) => {
      html += `
        <div class="anatel-mat">
          <div class="anatel-mat-hdr">
            <div style="font-weight:700;font-size:15px;color:#ffc857">Matéria ${mIdx + 1}: ${mat.nome}</div>
            <span class="anatel-badge">${mat.questoes.length} questões</span>
          </div>
      `;

      mat.questoes.forEach(q => {
        qNum++;
        const chosen = userAnswers[q.id];
        let cCls = "anatel-opt";
        let eCls = "anatel-opt";
        if (!submitted) {
          if (chosen === true) cCls += " sel";
          if (chosen === false) eCls += " sel";
        } else {
          if (q.resposta === true) cCls += " right";
          else if (chosen === true) cCls += " wrong";
          if (q.resposta === false) eCls += " right";
          else if (chosen === false) eCls += " wrong";
        }

        html += `
          <div class="anatel-q">
            <div class="anatel-q-top">
              <span>Questão ${qNum} • ${q.id}</span>
              <span>${submitted ? (chosen === q.resposta ? "Acertou" : "Errou") : (chosen !== undefined ? "Marcada" : "Em branco")}</span>
            </div>
            <div class="anatel-q-txt">${q.enunciado}</div>
            <div class="anatel-opts">
              <button type="button" class="${cCls}" onclick="SimuladoAnatel.answer('${q.id}', true)">CERTO</button>
              <button type="button" class="${eCls}" onclick="SimuladoAnatel.answer('${q.id}', false)">ERRADO</button>
            </div>
            ${submitted ? `<div class="anatel-exp"><b>Gabarito: ${q.resposta ? "CERTO" : "ERRADO"}.</b> ${q.explicacao}</div>` : ""}
          </div>
        `;
      });

      html += `</div>`;
    });

    html += `</div>`;
    root.innerHTML = html;
  }

  async function mountAuto() {
    ensureSimCss();
    let host = document.getElementById("anatelSimRoot");
    if (!host) {
      host = document.createElement("div");
      host.id = "anatelSimRoot";
      const target = document.querySelector("#app, main, .wrap, #sec-simulado, section") || document.body;
      target.appendChild(host);
    }
    await loadLatestBank();
    if (!currentExam.length) {
      currentExam = buildExamForClass(selectedClass);
    }
    renderExam();
  }

  window.SimuladoAnatel = {
    mountAuto,
    selectClass,
    answer,
    finish: finishExam,
    async reloadAndStart() {
      await loadLatestBank();
      startNewExam();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAuto);
  } else {
    mountAuto();
  }
})();

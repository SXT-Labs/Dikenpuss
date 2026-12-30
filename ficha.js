/* =====================================================================
 * FICHA OFICIAL EM PDF
 * Preenche assets/ficha-editavel.pdf com o personagem escolhido, dentro do
 * navegador (biblioteca pdf-lib, em assets/). Carregado só no clique.
 * Os campos continuam editáveis no arquivo baixado.
 * ===================================================================== */
import { PDFDocument, StandardFonts, TextAlignment } from './assets/pdf-lib.esm.min.js';

// Nome interno de cada campo do PDF (o arquivo original usa códigos sem significado)
const FIELDS = {
  "nome": "text_1aoob",
  "antecedente": "text_2flth",
  "classe": "text_3nuh",
  "especie": "text_4wwck",
  "subclasse": "text_5jrjt",
  "nivel": "text_6zece",
  "exp": "text_7rwjo",
  "ca": "text_8izmy",
  "escudo": "checkbox_148cprb",
  "pvAtual": "text_9dyuu",
  "pvMax": "text_11jfgo",
  "dadoVidaMax": "text_13kgoy",
  "proficiencia": "text_14hfyo",
  "iniciativa": "text_21mpbm",
  "velocidade": "text_22zico",
  "tamanho": "text_23izdr",
  "percepcaoPassiva": "text_24dqfn",
  "modINT": "text_15bxvo",
  "modFOR": "text_16ljqm",
  "modSAB": "text_17fyyp",
  "modDES": "text_18ewiu",
  "modCAR": "text_19eccb",
  "modCON": "text_20wsze",
  "valorINT": "text_49swbc",
  "valorFOR": "text_50jovf",
  "valorSAB": "text_51jzpy",
  "valorDES": "text_52nepg",
  "valorCON": "text_53xwyj",
  "valorCAR": "text_54jmfy",
  "salvaINT": "text_25jyjb",
  "periciaArcanismo": "text_26tliz",
  "periciaHistória": "text_27bqtw",
  "periciaInvestigação": "text_28kewv",
  "periciaNatureza": "text_29navp",
  "periciaReligião": "text_30yhjl",
  "salvaFOR": "text_31muji",
  "periciaAtletismo": "text_32gkcr",
  "salvaDES": "text_33zoxn",
  "periciaAcrobacia": "text_34gtmf",
  "periciaPrestidigitação": "text_35thxg",
  "periciaFurtividade": "text_36lpll",
  "salvaSAB": "text_37hqrf",
  "periciaLidar com Animais": "text_38kcat",
  "periciaIntuição": "text_39jknh",
  "periciaMedicina": "text_40innv",
  "periciaPercepção": "text_41enee",
  "periciaSobrevivência": "text_42zfcc",
  "salvaCON": "text_43noxw",
  "salvaCAR": "text_44inbx",
  "periciaEnganação": "text_45drlt",
  "periciaIntimidação": "text_46mmwf",
  "periciaAtuação": "text_47btcg",
  "periciaPersuasão": "text_48njog",
  "profSalvaINT": "checkbox_155clsx",
  "profArcanismo": "checkbox_156ajbg",
  "profHistória": "checkbox_157ldxn",
  "profInvestigação": "checkbox_158pmwq",
  "profNatureza": "checkbox_159vfpc",
  "profReligião": "checkbox_160aaud",
  "profSalvaFOR": "checkbox_161uxhr",
  "profAtletismo": "checkbox_162oonu",
  "profSalvaDES": "checkbox_163psjp",
  "profAcrobacia": "checkbox_164bozr",
  "profPrestidigitação": "checkbox_165vjtz",
  "profFurtividade": "checkbox_166ftbk",
  "profSalvaSAB": "checkbox_167kfjh",
  "profLidar com Animais": "checkbox_168ttw",
  "profIntuição": "checkbox_169jjck",
  "profMedicina": "checkbox_170sfjg",
  "profPercepção": "checkbox_171mwai",
  "profSobrevivência": "checkbox_172vqbb",
  "profSalvaCON": "checkbox_173fypr",
  "profSalvaCAR": "checkbox_175sftt",
  "profEnganação": "checkbox_176bkku",
  "profIntimidação": "checkbox_177husr",
  "profAtuação": "checkbox_178ydvd",
  "profPersuasão": "checkbox_179mjzi",
  "treinoL": "checkbox_180jnac",
  "treinoM": "checkbox_181kvqx",
  "treinoP": "checkbox_182glwy",
  "treinoE": "checkbox_183ootk",
  "armas": "textarea_55cuqv",
  "ferramentas": "textarea_56maty",
  "caracteristicasA": "textarea_118xiuy",
  "caracteristicasB": "textarea_119wweb",
  "racas": "textarea_120zvmx",
  "talentos": "textarea_121oryi",
  "ataqueNome0": "text_57zdom",
  "ataqueNotas0": "text_63looj",
  "ataqueDano0": "text_69bfge",
  "ataqueBonus0": "text_75pqzn",
  "ataqueNome1": "text_58ylyp",
  "ataqueNotas1": "text_64syxl",
  "ataqueDano1": "text_70cros",
  "ataqueBonus1": "text_76mqyg",
  "ataqueNome2": "text_59pvyl",
  "ataqueNotas2": "text_65byds",
  "ataqueDano2": "text_71zqff",
  "ataqueBonus2": "text_77wjft",
  "ataqueNome3": "text_60puik",
  "ataqueNotas3": "text_66mtkj",
  "ataqueDano3": "text_72qncu",
  "ataqueBonus3": "text_78mhak",
  "ataqueNome4": "text_61fskk",
  "ataqueNotas4": "text_67rdkj",
  "ataqueDano4": "text_73sgjc",
  "ataqueBonus4": "text_79sqgq",
  "ataqueNome5": "text_62znay",
  "ataqueNotas5": "text_68ecij",
  "ataqueDano5": "text_74oyar",
  "ataqueBonus5": "text_80mqng",
  "conjAtributo": "text_209qhmj",
  "conjMod": "text_122huay",
  "conjCD": "text_123sqib",
  "conjAtaque": "text_124ceqd",
  "espacos1": "text_434fmhi",
  "espacos2": "text_435bazu",
  "historia": "textarea_126gxsf",
  "idiomas": "textarea_128qxfn",
  "equipamento": "textarea_127svto",
  "moedaPO": "text_355kiok",
  "magiaNivel0": "text_318anec",
  "magiaNivel1": "text_319zemp",
  "magiaNivel2": "text_320achd",
  "magiaNivel3": "text_321nfkr",
  "magiaNivel4": "text_322wzbx",
  "magiaNivel5": "text_323prpm",
  "magiaNivel6": "text_324eazm",
  "magiaNivel7": "text_325ijwg",
  "magiaNivel8": "text_326bfre",
  "magiaNivel9": "text_327htfm",
  "magiaNivel10": "text_329ogxi",
  "magiaNivel11": "text_330vrso",
  "magiaNivel12": "text_331bz",
  "magiaNivel13": "text_332hynk",
  "magiaNivel14": "text_333cuyl",
  "magiaNivel15": "text_334ntcq",
  "magiaNivel16": "text_335auux",
  "magiaNivel17": "text_336edfl",
  "magiaNivel18": "text_337bkcl",
  "magiaNivel19": "text_338cxow",
  "magiaNivel20": "text_339wwdm",
  "magiaNivel21": "text_340tcz",
  "magiaNivel22": "text_341atzt",
  "magiaNivel23": "text_342ksij",
  "magiaNivel24": "text_343fmhw",
  "magiaNivel25": "text_344ddyl",
  "magiaNivel26": "text_345lnzn",
  "magiaNivel27": "text_346ekxu",
  "magiaNivel28": "text_347hqlw",
  "magiaNivel29": "text_348onem",
  "magiaNome0": "text_288qujt",
  "magiaNome1": "text_289axhd",
  "magiaNome2": "text_290lmio",
  "magiaNome3": "text_291ljgr",
  "magiaNome4": "text_292upnd",
  "magiaNome5": "text_293zwds",
  "magiaNome6": "text_294pxhc",
  "magiaNome7": "text_295cvzt",
  "magiaNome8": "text_296luha",
  "magiaNome9": "text_297htaz",
  "magiaNome10": "text_298wbzm",
  "magiaNome11": "text_299sigr",
  "magiaNome12": "text_300ahxk",
  "magiaNome13": "text_301cwbz",
  "magiaNome14": "text_302ewwp",
  "magiaNome15": "text_303cuix",
  "magiaNome16": "text_304xskb",
  "magiaNome17": "text_305gwig",
  "magiaNome18": "text_306sorf",
  "magiaNome19": "text_307ykqn",
  "magiaNome20": "text_308wwhe",
  "magiaNome21": "text_309enjs",
  "magiaNome22": "text_310jdm",
  "magiaNome23": "text_311ghoq",
  "magiaNome24": "text_312llsw",
  "magiaNome25": "text_313pcur",
  "magiaNome26": "text_314hhga",
  "magiaNome27": "text_315enji",
  "magiaNome28": "text_316bkoo",
  "magiaNome29": "text_317qlqa",
  "magiaTempo0": "text_357kgvr",
  "magiaTempo1": "text_358uuoz",
  "magiaTempo2": "text_359mowm",
  "magiaTempo3": "text_360frxp",
  "magiaTempo4": "text_361nyas",
  "magiaTempo5": "text_362irmn",
  "magiaTempo6": "text_364wufj",
  "magiaTempo7": "text_365blgq",
  "magiaTempo8": "text_366thgx",
  "magiaTempo9": "text_367rrph",
  "magiaTempo10": "text_368zt",
  "magiaTempo11": "text_369raip",
  "magiaTempo12": "text_370jbwc",
  "magiaTempo13": "text_371qoav",
  "magiaTempo14": "text_372icub",
  "magiaTempo15": "text_373ortg",
  "magiaTempo16": "text_374idrr",
  "magiaTempo17": "text_375ro",
  "magiaTempo18": "text_376maeb",
  "magiaTempo19": "text_377mswu",
  "magiaTempo20": "text_378tgsm",
  "magiaTempo21": "text_379kpkj",
  "magiaTempo22": "text_380qipb",
  "magiaTempo23": "text_381iphd",
  "magiaTempo24": "text_382ghpc",
  "magiaTempo25": "text_383hzpz",
  "magiaTempo26": "text_384wszw",
  "magiaTempo27": "text_385lquj",
  "magiaTempo28": "text_386bzlm",
  "magiaTempo29": "text_387lpjj",
  "magiaAlcance0": "text_404mdly",
  "magiaAlcance1": "text_405udro",
  "magiaAlcance2": "text_406ybgs",
  "magiaAlcance3": "text_407uigd",
  "magiaAlcance4": "text_408uvhe",
  "magiaAlcance5": "text_409lgal",
  "magiaAlcance6": "text_410xkad",
  "magiaAlcance7": "text_411mscu",
  "magiaAlcance8": "text_412tnax",
  "magiaAlcance9": "text_413mqcz",
  "magiaAlcance10": "text_414krn",
  "magiaAlcance11": "text_415lqlz",
  "magiaAlcance12": "text_416aczh",
  "magiaAlcance13": "text_417rymg",
  "magiaAlcance14": "text_418zwhg",
  "magiaAlcance15": "text_419tful",
  "magiaAlcance16": "text_420aybs",
  "magiaAlcance17": "text_421qlje",
  "magiaAlcance18": "text_422phcl",
  "magiaAlcance19": "text_423msyf",
  "magiaAlcance20": "text_424ziee",
  "magiaAlcance21": "text_425acls",
  "magiaAlcance22": "text_426mdta",
  "magiaAlcance23": "text_427fhan",
  "magiaAlcance24": "text_428nfjy",
  "magiaAlcance25": "text_429fgpb",
  "magiaAlcance26": "text_430djh",
  "magiaAlcance27": "text_431hixa",
  "magiaAlcance28": "text_432vrah",
  "magiaAlcance29": "text_433labc",
  "magiaNotas0": "text_443feqr",
  "magiaNotas1": "text_444rbsd",
  "magiaNotas2": "text_445jykv",
  "magiaNotas3": "text_446vcmy",
  "magiaNotas4": "text_447ykxt",
  "magiaNotas5": "text_448ymgm",
  "magiaNotas6": "text_449jx",
  "magiaNotas7": "text_450erxn",
  "magiaNotas8": "text_451fczs",
  "magiaNotas9": "text_452zthf",
  "magiaNotas10": "text_453vfvy",
  "magiaNotas11": "text_454wndj",
  "magiaNotas12": "text_455lnnp",
  "magiaNotas13": "text_456vfx",
  "magiaNotas14": "text_457dmpj",
  "magiaNotas15": "text_458rlgp",
  "magiaNotas16": "text_459izzc",
  "magiaNotas17": "text_460vdsq",
  "magiaNotas18": "text_461ktek",
  "magiaNotas19": "text_462btzt",
  "magiaNotas20": "text_463vmvl",
  "magiaNotas21": "text_464dg",
  "magiaNotas22": "text_465asee",
  "magiaNotas23": "text_466xdmn",
  "magiaNotas24": "text_467bjap",
  "magiaNotas25": "text_468xpmq",
  "magiaNotas26": "text_469jrpc",
  "magiaNotas27": "text_470hxrc",
  "magiaNotas28": "text_471yekd",
  "magiaNotas29": "text_472tbdo",
  "magiaC0": "checkbox_206oxpl",
  "magiaC1": "checkbox_211lqvi",
  "magiaC2": "checkbox_216gmow",
  "magiaC3": "checkbox_217xqun",
  "magiaC4": "checkbox_220kfzx",
  "magiaC5": "checkbox_223vfon",
  "magiaC6": "checkbox_228zflc",
  "magiaC7": "checkbox_229bnn",
  "magiaC8": "checkbox_234dqwb",
  "magiaC9": "checkbox_235l",
  "magiaC10": "checkbox_238yhpg",
  "magiaC11": "checkbox_241zkxw",
  "magiaC12": "checkbox_246jqok",
  "magiaC13": "checkbox_247znbt",
  "magiaC14": "checkbox_248yjrz",
  "magiaC15": "checkbox_249tplf",
  "magiaC16": "checkbox_250wqqy",
  "magiaC17": "checkbox_251qotd",
  "magiaC18": "checkbox_252toiv",
  "magiaC19": "checkbox_253bfkr",
  "magiaC20": "checkbox_254cefe",
  "magiaC21": "checkbox_255bqjh",
  "magiaC22": "checkbox_256cvcf",
  "magiaC23": "checkbox_257fbxk",
  "magiaC24": "checkbox_258rxhb",
  "magiaC25": "checkbox_259ewlq",
  "magiaC26": "checkbox_260cgys",
  "magiaC27": "checkbox_261vhmn",
  "magiaC28": "checkbox_262xkon",
  "magiaC29": "checkbox_263hguk",
  "magiaR0": "checkbox_207rxuq",
  "magiaR1": "checkbox_212rcfn",
  "magiaR2": "checkbox_215cpdg",
  "magiaR3": "checkbox_218puos",
  "magiaR4": "checkbox_221oxhn",
  "magiaR5": "checkbox_224pscn",
  "magiaR6": "checkbox_227xut",
  "magiaR7": "checkbox_230parc",
  "magiaR8": "checkbox_233gfan",
  "magiaR9": "checkbox_236sgtt",
  "magiaR10": "checkbox_239qwui",
  "magiaR11": "checkbox_242hkec",
  "magiaR12": "checkbox_245iujz",
  "magiaR13": "checkbox_403jjwm",
  "magiaR14": "checkbox_399puja",
  "magiaR15": "checkbox_395cmyc",
  "magiaR16": "checkbox_394vyhd",
  "magiaR17": "checkbox_393lhrs",
  "magiaR18": "checkbox_390hjem",
  "magiaR19": "checkbox_388xvfu",
  "magiaR20": "checkbox_264vkzj",
  "magiaR21": "checkbox_266cvnz",
  "magiaR22": "checkbox_268uqjs",
  "magiaR23": "checkbox_270dlx",
  "magiaR24": "checkbox_272rwmv",
  "magiaR25": "checkbox_274taza",
  "magiaR26": "checkbox_277nfwm",
  "magiaR27": "checkbox_278ojqa",
  "magiaR28": "checkbox_281tscv",
  "magiaR29": "checkbox_282rgtr",
  "magiaM0": "checkbox_208etdw",
  "magiaM1": "checkbox_213yhlf",
  "magiaM2": "checkbox_214uxrl",
  "magiaM3": "checkbox_219eyon",
  "magiaM4": "checkbox_222zdas",
  "magiaM5": "checkbox_225xteb",
  "magiaM6": "checkbox_226lrgq",
  "magiaM7": "checkbox_231puyq",
  "magiaM8": "checkbox_232ushd",
  "magiaM9": "checkbox_237tyxi",
  "magiaM10": "checkbox_240cxsc",
  "magiaM11": "checkbox_243eqmc",
  "magiaM12": "checkbox_244umvn",
  "magiaM13": "checkbox_402spwa",
  "magiaM14": "checkbox_400bcfd",
  "magiaM15": "checkbox_398ukum",
  "magiaM16": "checkbox_397aecs",
  "magiaM17": "checkbox_396yxtx",
  "magiaM18": "checkbox_392glfj",
  "magiaM19": "checkbox_389taoe",
  "magiaM20": "checkbox_265yjq",
  "magiaM21": "checkbox_267yyjj",
  "magiaM22": "checkbox_269biot",
  "magiaM23": "checkbox_271bauq",
  "magiaM24": "checkbox_273khxl",
  "magiaM25": "checkbox_275mhyf",
  "magiaM26": "checkbox_276yyjz",
  "magiaM27": "checkbox_279zdzj",
  "magiaM28": "checkbox_280rxqc",
  "magiaM29": "checkbox_283bfnq",
};

// Magias usadas nas fichas, extraídas do Livro do Jogador:
// [círculo, tempo, alcance, concentração, ritual, material, duração]
const SPELLS = {
  "Acalmar Emoções": [2, "Ação", "18 metros", 1, 0, 0, "1 minuto"],
  "Acudir os Moribundos": [0, "Ação", "4,5 metros", 0, 0, 0, "Instantânea"],
  "Alarme": [1, "1 minuto", "9 metros", 0, 1, 1, "8 horas"],
  "Alterar-se": [2, "Ação", "Pessoal", 1, 0, 0, "1 hora"],
  "Amigos": [0, "Ação", "3 metros", 1, 0, 1, "1 minuto"],
  "Amizade Animal": [1, "Ação", "9 metros", 0, 0, 1, "24 horas"],
  "Arma Espiritual": [2, "Ação Bônus", "18 metros", 1, 0, 0, "1 minuto"],
  "Arma Mágica": [2, "Ação Bônus", "Toque", 0, 0, 0, "1 hora"],
  "Armadura Arcana": [1, "Ação", "Toque", 0, 0, 1, "8 horas"],
  "Armadura de Agathys": [1, "Ação Bônus", "Pessoal", 0, 0, 1, "1 hora"],
  "Arte Druídica": [0, "Ação", "9 metros", 0, 0, 0, "Instantânea"],
  "Aumentar/Reduzir": [2, "Ação", "9 metros", 1, 0, 1, "1 minuto"],
  "Auxílio": [2, "Ação", "9 metros", 0, 0, 1, "8 horas"],
  "Bênção": [1, "Ação", "9 metros", 1, 0, 1, "1 minuto"],
  "Bolha Ácida": [0, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
  "Bom Fruto": [1, "Ação", "Pessoal", 0, 0, 1, "24 horas"],
  "Bordão Místico": [0, "Ação Bônus", "Pessoal", 0, 0, 1, "1 minuto"],
  "Braços de Hadar": [1, "Ação", "Pessoal", 0, 0, 0, "Instantânea"],
  "Chama Sagrada": [0, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
  "Chicote de Espinhos": [0, "Ação", "9 metros", 0, 0, 1, "Instantânea"],
  "Comando": [1, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
  "Compreender Idiomas": [1, "Ação", "Pessoal", 0, 1, 1, "1 hora"],
  "Convocar Familiar": [1, "1 hora", "3 metros", 0, 1, 1, "Instantânea"],
  "Crescer Espinhos": [2, "Ação", "45 metros", 1, 0, 1, "10 minutos"],
  "Criar Chamas": [0, "Ação Bônus", "Pessoal", 0, 0, 0, "10 minutos"],
  "Curar Ferimentos": [1, "Ação", "Toque", 0, 0, 0, "Instantânea"],
  "Danação": [1, "Ação Bônus", "27 metros", 1, 0, 1, "1 hora"],
  "Despedaçar": [2, "Ação", "18 metros", 0, 0, 1, "Instantânea"],
  "Destruição Cauterizante": [1, "Ação Bônus", "Pessoal", 0, 0, 0, "1 minuto"],
  "Destruição Colérica": [1, "Ação Bônus", "Pessoal", 0, 0, 0, "1 minuto"],
  "Destruição Divina": [1, "Ação Bônus", "Pessoal", 0, 0, 0, "Instantânea"],
  "Detectar Magia": [1, "Ação", "Pessoal", 1, 1, 0, "10 minutos"],
  "Detectar Pensamentos": [2, "Ação", "Pessoal", 1, 0, 1, "1 minuto"],
  "Disco Flutuante de Tenser": [1, "Ação", "9 metros", 0, 1, 1, "1 hora"],
  "Disfarçar-se": [1, "Ação", "Pessoal", 0, 0, 0, "1 hora"],
  "Duelo Compelido": [1, "Ação Bônus", "9 metros", 1, 0, 0, "1 minuto"],
  "Elementalismo": [0, "Ação", "9 metros", 0, 0, 0, "Instantânea"],
  "Emaranhar": [1, "Ação", "27 metros", 1, 0, 0, "1 minuto"],
  "Enfeitiçar Pessoa": [1, "Ação", "9 metros", 0, 0, 0, "1 hora"],
  "Escudo Arcano": [1, "Reação", "Pessoal", 0, 0, 0, "1 rodada"],
  "Escudo da Fé": [1, "Ação Bônus", "18 metros", 1, 0, 1, "10 minutos"],
  "Escuridão": [2, "Ação", "18 metros", 1, 0, 1, "10 minutos"],
  "Esfera Flamejante": [2, "Ação", "18 metros", 1, 0, 1, "1 minuto"],
  "Explosão Elemental": [0, "Ação", "36 metros", 0, 0, 0, "Instantânea"],
  "Faca de Gelo": [1, "Ação", "18 metros", 0, 0, 1, "Instantânea"],
  "Fagulha Estelar": [0, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
  "Falar com Animais": [1, "Ação", "Pessoal", 0, 1, 0, "10 minutos"],
  "Favor Divino": [1, "Ação Bônus", "Pessoal", 0, 0, 0, "1 minuto"],
  "Fogo das Fadas": [1, "Ação", "18 metros", 1, 0, 0, "1 minuto"],
  "Força Espectral": [2, "Ação", "18 metros", 1, 0, 1, "1 minuto"],
  "Gargalhada Nefasta de Tasha": [1, "Ação", "9 metros", 1, 0, 1, "1 minuto"],
  "Golpe Certeiro": [0, "Ação", "Pessoal", 0, 0, 1, "Instantânea"],
  "Golpe Constritor": [1, "Ação Bônus", "Pessoal", 1, 0, 0, "1 minuto"],
  "Graxa": [1, "Ação", "18 metros", 0, 0, 1, "1 minuto"],
  "Heroísmo": [1, "Ação", "Toque", 1, 0, 0, "1 minuto"],
  "Identificar": [1, "1 minuto", "Toque", 0, 1, 1, "Instantânea"],
  "Ilusão Menor": [0, "Ação", "9 metros", 0, 0, 1, "1 minuto"],
  "Invisibilidade": [2, "Ação", "Toque", 1, 0, 1, "1 hora"],
  "Leque Cromático": [1, "Ação", "Pessoal", 0, 0, 1, "Instantânea"],
  "Levitação": [2, "Ação", "18 metros", 1, 0, 1, "10 minutos"],
  "Luz": [0, "Ação", "Toque", 0, 0, 1, "1 hora"],
  "Luzes Dançantes": [0, "Ação", "36 metros", 1, 0, 1, "1 minuto"],
  "Mãos Flamejantes": [1, "Ação", "Pessoal", 0, 0, 0, "Instantânea"],
  "Mãos Mágicas": [0, "Ação", "9 metros", 0, 0, 0, "1 minuto"],
  "Marca do Predador": [1, "Ação Bônus", "27 metros", 1, 0, 0, "1 hora"],
  "Mensagem": [0, "Ação", "36 metros", 0, 0, 1, "1 rodada"],
  "Mísseis Mágicos": [1, "Ação", "36 metros", 0, 0, 0, "Instantânea"],
  "Névoa Obscurecente": [1, "Ação", "36 metros", 1, 0, 0, "1 hora"],
  "Onda Trovejante": [1, "Ação", "Pessoal", 0, 0, 0, "Instantânea"],
  "Oração de Cura": [2, "10 minutos", "9 metros", 0, 0, 0, "Instantânea"],
  "Orbe Cromático": [1, "Ação", "27 metros", 0, 0, 1, "Instantânea"],
  "Orientação": [0, "Ação", "Toque", 1, 0, 0, "1 minuto"],
  "Palavra Curativa": [1, "Ação Bônus", "18 metros", 0, 0, 0, "Instantânea"],
  "Palavra de Radiância": [0, "Ação", "Pessoal", 0, 0, 1, "Instantânea"],
  "Paralisar Pessoa": [2, "Ação", "18 metros", 1, 0, 1, "1 minuto"],
  "Passo Nebuloso": [2, "Ação Bônus", "Pessoal", 0, 0, 0, "Instantânea"],
  "Passos Largos": [1, "Ação", "Toque", 0, 0, 1, "1 hora"],
  "Pele-casca": [2, "Ação Bônus", "Toque", 0, 0, 1, "1 hora"],
  "Perdição": [1, "Ação", "9 metros", 1, 0, 1, "1 minuto"],
  "Prestidigitação Arcana": [0, "Ação", "3 metros", 0, 0, 0, "Até 1 hora"],
  "Proteção Contra Lâminas": [0, "Ação", "Pessoal", 1, 0, 0, "1 minuto"],
  "Proteção Contra o Bem e o Mal": [1, "Ação", "Toque", 1, 0, 1, "10 minutos"],
  "Queda Suave": [1, "Reação", "18 metros", 0, 0, 1, "1 minuto"],
  "Raio Ardente": [2, "Ação", "36 metros", 0, 0, 0, "Instantânea"],
  "Raio de Bruxa": [1, "Ação", "18 metros", 1, 0, 1, "1 minuto"],
  "Raio de Fogo": [0, "Ação", "36 metros", 0, 0, 0, "Instantânea"],
  "Raio de Gelo": [0, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
  "Raio Guia": [1, "Ação", "36 metros", 0, 0, 0, "1 rodada"],
  "Raio Lunar": [2, "Ação", "36 metros", 1, 0, 1, "1 minuto"],
  "Raio Místico": [0, "Ação", "36 metros", 0, 0, 0, "Instantânea"],
  "Reflexos": [2, "Ação", "Pessoal", 0, 0, 0, "1 minuto"],
  "Reparar": [0, "1 minuto", "Toque", 0, 0, 1, "Instantânea"],
  "Repreensão Diabólica": [1, "Reação", "18 metros", 0, 0, 0, "Instantânea"],
  "Resistência": [0, "Ação", "Toque", 1, 0, 0, "1 minuto"],
  "Restauração Menor": [2, "Ação Bônus", "Toque", 0, 0, 0, "Instantânea"],
  "Retirada Acelerada": [1, "Ação Bônus", "Pessoal", 1, 0, 0, "10 minutos"],
  "Salto": [1, "Ação Bônus", "Toque", 0, 0, 1, "1 minuto"],
  "Santuário": [1, "Ação Bônus", "9 metros", 0, 0, 1, "1 minuto"],
  "Saraivada de Espinhos": [1, "Ação Bônus", "Pessoal", 0, 0, 0, "Instantânea"],
  "Sentido Feral": [2, "Ação", "Toque", 1, 1, 0, "1 hora"],
  "Silêncio": [2, "Ação", "36 metros", 1, 1, 0, "10 minutos"],
  "Sono": [1, "Ação", "18 metros", 1, 0, 1, "1 minuto"],
  "Sopro de Dragão": [2, "Ação Bônus", "Toque", 1, 0, 1, "1 minuto"],
  "Sugestão": [2, "Ação", "9 metros", 1, 0, 1, "8 horas"],
  "Sussurros Dissonantes": [1, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
  "Talho Mental": [0, "Ação", "18 metros", 0, 0, 0, "1 rodada"],
  "Taumaturgia": [0, "Ação", "9 metros", 0, 0, 0, "Até 1 minuto"],
  "Teia": [2, "Ação", "18 metros", 1, 0, 1, "1 hora"],
  "Toque Chocante": [0, "Ação", "Toque", 0, 0, 0, "Instantânea"],
  "Toque Necrótico": [0, "Ação", "Toque", 0, 0, 0, "Instantânea"],
  "Trovão": [0, "Ação", "Pessoal", 0, 0, 0, "Instantânea"],
  "Ver o Invisível": [2, "Ação", "Pessoal", 0, 0, 1, "1 hora"],
  "Vigor Arcano": [2, "Ação Bônus", "Pessoal", 0, 0, 0, "Instantânea"],
  "Visão no Escuro": [2, "Ação", "Toque", 0, 0, 1, "8 horas"],
  "Vitalidade Vazia": [1, "Ação", "Pessoal", 0, 0, 1, "Instantânea"],
  "Zombaria Perversa": [0, "Ação", "18 metros", 0, 0, 0, "Instantânea"],
};

// Truques que causam dano: [dado, tipo, "atk" ou atributo da salvaguarda]
const DAMAGE_CANTRIPS = {
  "Bolha Ácida": ["1d6", "Ácido", "Destreza"],
  "Chama Sagrada": ["1d8", "Radiante", "Destreza"],
  "Chicote de Espinhos": ["1d6", "Perfurante", "atk"],
  "Criar Chamas": ["1d8", "Ígneo", "atk"],
  "Fagulha Estelar": ["1d8", "Radiante", "atk"],
  "Palavra de Radiância": ["1d6", "Radiante", "Constituição"],
  "Raio de Fogo": ["1d10", "Ígneo", "atk"],
  "Raio de Gelo": ["1d8", "Gélido", "atk"],
  "Raio Místico": ["1d10", "Energético", "atk"],
  "Talho Mental": ["1d6", "Psíquico", "Inteligência"],
  "Toque Chocante": ["1d8", "Elétrico", "atk"],
  "Toque Necrótico": ["1d10", "Necrótico", "atk"],
  "Trovão": ["1d6", "Trovejante", "Constituição"],
  "Zombaria Perversa": ["1d6", "Psíquico", "Sabedoria"],
};

const ABILITY_NAMES = { FOR: 'Força', DES: 'Destreza', CON: 'Constituição', INT: 'Inteligência', SAB: 'Sabedoria', CAR: 'Carisma' };

const SKILLS = {
  FOR: ['Atletismo'],
  DES: ['Acrobacia', 'Prestidigitação', 'Furtividade'],
  CON: [],
  INT: ['Arcanismo', 'História', 'Investigação', 'Natureza', 'Religião'],
  SAB: ['Lidar com Animais', 'Intuição', 'Medicina', 'Percepção', 'Sobrevivência'],
  CAR: ['Enganação', 'Intimidação', 'Atuação', 'Persuasão'],
};

// L = leve, M = média, P = pesada, E = escudos
const TRAINING = {
  barbaro: ['LME', 'Armas Simples e Marciais'],
  bardo: ['L', 'Armas Simples'],
  bruxo: ['L', 'Armas Simples'],
  clerigo: ['LME', 'Armas Simples'],
  druida: ['LE', 'Armas Simples'],
  feiticeiro: ['', 'Armas Simples'],
  guerreiro: ['LMPE', 'Armas Simples e Marciais'],
  ladino: ['L', 'Armas Simples e armas Marciais com a propriedade Acuidade ou Leve'],
  mago: ['', 'Armas Simples'],
  monge: ['', 'Armas Simples e armas Marciais com a propriedade Leve'],
  paladino: ['LMPE', 'Armas Simples e Marciais'],
  patrulheiro: ['LME', 'Armas Simples e Marciais'],
};

const mod = (value) => Math.floor((value - 10) / 2);
const signed = (n) => (n >= 0 ? `+${n}` : `${n}`);
const toNumber = (text) => parseInt(text.replace('−', '-'), 10);

// A fonte do PDF não tem alguns símbolos usados no site
const NOT_IN_FONT = /[^\x20-\x7E\xA0-\xFF€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/gu;
const LOOKALIKES = { ł: 'l', Ł: 'L', đ: 'd', Đ: 'D', ı: 'i' };

// Troca letras de outros alfabetos pela versão simples; emojis e o que mais não existir na fonte saem
const clean = (text) =>
  String(text)
    .normalize('NFC')
    .replace(/−/g, '-')
    .replace(/★/g, '*')
    .replace(/→/g, '->')
    .replace(/\s+/g, ' ')
    .replace(NOT_IN_FONT, (c) => LOOKALIKES[c] ?? c.normalize('NFKD').replace(NOT_IN_FONT, ''))
    .replace(/ +/g, ' ')
    .trim();

// Diz se o texto da pessoa tem símbolos que não vão aparecer na ficha
const losesSymbols = (text) =>
  [...String(text).normalize('NFC').replace(/[−★→\s]/g, '')].some((c) => !clean(c));

function parseSkills(char) {
  const skills = {};
  for (const m of (char.details.skills || '').matchAll(/([A-ZÀ-Ú][A-Za-zÀ-ú ]+?) ([+−]\d+)/g)) {
    skills[m[1].trim()] = toNumber(m[2]);
  }
  return skills;
}

// "Machado Grande +5 (1d12+3 cortante, Duas Mãos)" -> linha da tabela
function parseAttack(text) {
  const m = text.match(/^(.+?) ([+−]\d+) \((.+)\)$/);
  if (!m) return { name: text, bonus: '', damage: '', notes: '' };
  const cut = m[3].search(/, |; /);
  return {
    name: m[1],
    bonus: m[2],
    damage: cut < 0 ? m[3] : m[3].slice(0, cut),
    notes: cut < 0 ? '' : m[3].slice(cut + 2).replace('segunda lâmina', '2ª').replace('com Ação Bônus', '(A. Bônus)'),
  };
}

const shortRange = (text) => text.replace(' metros', ' m');
const shortTime = (text) => text.replace('Ação Bônus', 'A. Bônus').replace(/ minutos?/, ' min');

function parseSpells(text) {
  const names = Object.keys(SPELLS).sort((a, b) => b.length - a.length);
  const finder = new RegExp(names.join('|'), 'g');
  const rows = [];
  for (const sentence of text.split(/\.\s+(?=[A-ZÀ-Ú])/)) {
    if (/^CD \d/.test(sentence)) continue;
    const ability = sentence.match(/(FOR|DES|CON|INT|SAB|CAR)\)/)?.[1];
    let label = sentence.split(/ \(|:|,/)[0];
    if (/^(Truques|Preparadas)/.test(label)) label = '';
    else if (/^Também no livro/.test(label)) label = 'No livro, não preparada';
    else if (/^Pelo talento/.test(label)) label = 'Talento';
    else if (/^(Linhagem|Legado|Traço)/.test(label)) label = 'Espécie';
    else if (/^Pelas invocações/.test(label)) label = 'Invocação, à vontade';
    else if (/^Sempre/.test(label)) label = 'Sempre preparada';
    else if (/^Círculo da Terra/.test(label)) label = 'Círculo da Terra';
    if (ability && label) label += ` (${ability})`;

    for (const m of sentence.matchAll(finder)) {
      const [circle, time, range, conc, ritual, material, duration] = SPELLS[m[0]];
      const after = sentence.slice(m.index + m[0].length);
      const free = /^ \(1 vez grátis/.test(after) ? ', 1/D. Longo' : /^ grátis 2/.test(after) ? ', 2/D. Longo' : '';
      rows.push({ name: m[0], circle, time, range, conc, ritual, material, notes: label ? label + free : duration });
    }
  }
  return rows.sort((a, b) => a.circle - b.circle);
}

export function buildSheetData({ char, cls, playerName = '', playerNotes = '' }) {
  const d = char.details;
  const text = {};
  const checks = [];
  const player = clean(playerName);
  const notes = clean(playerNotes);
  const put = (key, value) => {
    if (value !== undefined && value !== null && value !== '') text[key] = clean(value);
  };
  const lines = (key, list) => {
    text[key] = list.filter(Boolean).map(clean).join('\n');
  };

  put('nome', char.name);
  put('antecedente', char.background);
  put('classe', cls.name);
  put('especie', char.race);
  put('subclasse', char.subclass);
  put('nivel', char.level);
  put('exp', '900');
  put('ca', char.ac);
  put('pvAtual', char.hp);
  put('pvMax', char.hp);
  put('dadoVidaMax', d.combat.match(/Dados de Vida (\d+d\d+)/)?.[1]);
  put('proficiencia', '+2');
  put('iniciativa', d.combat.match(/Iniciativa ([+−]\d+)/)?.[1]);
  put('velocidade', d.combat.match(/Deslocamento ([\d,]+ m)/)?.[1]);
  put('tamanho', /^(Pequenin|Gnom)/.test(char.race) ? 'Pequeno' : 'Médio');
  put('percepcaoPassiva', d.combat.match(/Percepção Passiva (\d+)/)?.[1]);

  // Atributos, salvaguardas e perícias
  const skills = parseSkills(char);
  const trained = d.saves.match(/treinadas: (.+?)\)/)?.[1] || '';
  for (const [ability, list] of Object.entries(SKILLS)) {
    const base = mod(char.stats[ability]);
    put(`mod${ability}`, signed(base));
    put(`valor${ability}`, char.stats[ability]);
    put(`salva${ability}`, d.saves.match(new RegExp(`${ability} ([+−]\\d+)`))?.[1]);
    if (trained.includes(ability)) checks.push(`profSalva${ability}`);
    for (const skill of list) {
      // Pau pra Toda Obra (Bardo): +1 no que não tem proficiência
      const value = skills[skill] ?? base + (cls.id === 'bardo' ? 1 : 0);
      put(`pericia${skill}`, signed(value));
      // +3 vem só da Ordem do Clérigo ou Druida, sem proficiência
      if (skills[skill] !== undefined && value - base !== 3) checks.push(`prof${skill}`);
    }
  }

  // Treinamentos
  let [armor, weapons] = TRAINING[cls.id];
  const features = d.features || [];
  if (features.some((f) => /Protetora? /.test(f) && /Marciais/.test(f))) {
    weapons = 'Armas Simples e Marciais';
    armor += cls.id === 'clerigo' ? 'P' : 'M';
  }
  for (const letter of armor) checks.push(`treino${letter}`);
  put('armas', weapons);
  put('ferramentas', d.tools);
  if (/\bescudo\b/i.test(d.equipment)) checks.push('escudo');

  // Armas e truques de dano
  const spells = parseSpells(d.spells || '');
  const magic = (d.spells || '').match(/CD (\d+) · ataque mágico ([+−]\d+) \((\w+)\)/);
  const ability = magic?.[3] || (d.spells || '').match(/(INT|SAB|CAR)\)/)?.[1];
  const castMod = ability ? mod(char.stats[ability]) : 0;
  const agonizing = features.some((f) => f.includes('Agonizante'));
  const cantrips = [...new Set(spells.map((s) => s.name))].filter((n) => DAMAGE_CANTRIPS[n]).map((name) => {
    const [dice, type, how] = DAMAGE_CANTRIPS[name];
    const extra = name === 'Raio Místico' && agonizing ? signed(castMod) : '';
    return {
      name,
      bonus: how === 'atk' ? signed(castMod + 2) : `CD ${10 + castMod}`,
      damage: `${dice}${extra} ${type.toLowerCase()}`,
      notes: `Truque, ${shortRange(SPELLS[name][2]).toLowerCase()}${how === 'atk' ? '' : `, salva ${how}`}`,
    };
  });
  const main = (char.mainAttacks || []).map(parseAttack);
  const spare = (char.spareAttacks || []).map(parseAttack);
  [...main, ...cantrips, ...spare].slice(0, 6).forEach((row, i) => {
    put(`ataqueNome${i}`, row.name);
    put(`ataqueBonus${i}`, row.bonus);
    put(`ataqueDano${i}`, row.damage);
    put(`ataqueNotas${i}`, row.notes);
  });

  // Textos longos
  lines('racas', (d.traits || '').replace(/\.$/, '').split(/; /).map((t) => `• ${t[0].toUpperCase()}${t.slice(1)}`));
  lines('talentos', (d.feats || []).map((f) => `• ${f}`));
  text.caracteristicas = features.map((f) => `• ${clean(f)}`);
  lines('historia', [
    player ? `Jogador: ${player}` : '',
    `${char.epithet} (${char.pronouns})`,
    char.personality,
    `“${char.quote}”`,
    notes ? `Anotações: ${notes}` : '',
  ]);
  put('idiomas', d.languages);
  lines('equipamento', d.equipment.replace(/\.$/, '').split(/[,;] /).filter((t) => !/^\d+ PO$/.test(t)).map((t) => `• ${t[0].toUpperCase()}${t.slice(1)}`));
  put('moedaPO', d.equipment.match(/(\d+) PO\.?$/)?.[1]);

  // Magia
  if (ability) {
    put('conjAtributo', ABILITY_NAMES[ability]);
    put('conjMod', signed(castMod));
    put('conjCD', 10 + castMod);
    put('conjAtaque', signed(castMod + 2));
  }
  for (const m of (d.spells || '').matchAll(/(\d)º círculo ×(\d)/g)) put(`espacos${m[1]}`, m[2]);
  spells.slice(0, 30).forEach((s, i) => {
    put(`magiaNivel${i}`, s.circle === 0 ? 'T' : s.circle);
    put(`magiaNome${i}`, s.name);
    put(`magiaTempo${i}`, shortTime(s.time));
    put(`magiaAlcance${i}`, shortRange(s.range));
    put(`magiaNotas${i}`, s.notes);
    if (s.conc) checks.push(`magiaC${i}`);
    if (s.ritual) checks.push(`magiaR${i}`);
    if (s.material) checks.push(`magiaM${i}`);
  });

  return { text, checks };
}

function wrapCount(font, text, size, width) {
  let count = 0;
  for (const paragraph of text.split('\n')) {
    let line = '';
    count += 1;
    for (const word of paragraph.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && font.widthOfTextAtSize(next, size) > width) {
        count += 1;
        line = word;
      } else line = next;
    }
  }
  return count;
}

const fitsBox = (font, text, size, box) =>
  wrapCount(font, text, size, box.width - 8) * font.heightAtSize(size) * 1.2 <= box.height - 6;

const sizesFrom = (max, min = 5) => {
  const sizes = [];
  for (let s = max; s >= min; s -= 0.25) sizes.push(s);
  return sizes;
};

export async function fillSheet(input, templateBytes) {
  const { text, checks } = buildSheetData(input);
  const pdf = await PDFDocument.load(templateBytes);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const form = pdf.getForm();
  const overflow = [];
  const filled = [];
  // Fonte e tamanho ficam gravados no campo, para valer também quando a pessoa editar
  const setFont = (field, size) => {
    const appearance = `/Helv ${size} Tf 0 g`;
    field.acroField.setDefaultAppearance(appearance);
    for (const widget of field.acroField.getWidgets()) widget.setDefaultAppearance(appearance);
  };
  const boxOf = (key) => form.getTextField(FIELDS[key]).acroField.getWidgets()[0].getRectangle();

  const write = (key, value, max, multiline) => {
    const field = form.getTextField(FIELDS[key]);
    const box = boxOf(key);
    const size = sizesFrom(max).find((s) =>
      multiline ? fitsBox(font, value, s, box) : font.widthOfTextAtSize(value, s) <= box.width - 4 && font.heightAtSize(s) <= box.height
    );
    if (!size) overflow.push(key);
    if (!multiline && box.width < 60) field.setAlignment(TextAlignment.Center);
    setFont(field, size || 5);
    if (multiline) field.enableMultiline();
    field.setText(value);
    filled.push([field, size || 5]);
  };

  // As características ocupam as duas colunas, sem partir nenhuma ao meio
  const boxA = boxOf('caracteristicasA');
  const boxB = boxOf('caracteristicasB');
  const list = text.caracteristicas;
  delete text.caracteristicas;
  let split = null;
  for (const size of sizesFrom(8)) {
    let n = list.length;
    while (n > 0 && !fitsBox(font, list.slice(0, n).join('\n'), size, boxA)) n -= 1;
    const rest = list.slice(n).join('\n');
    if (fitsBox(font, rest, size, boxB)) {
      split = [list.slice(0, n).join('\n'), rest, size];
      break;
    }
  }
  if (!split) overflow.push('caracteristicas');
  const [first, second, featureSize] = split || [list.join('\n'), '', 5];
  write('caracteristicasA', first, featureSize, true);
  if (second) write('caracteristicasB', second, featureSize, true);

  const long = new Set(['armas', 'ferramentas', 'racas', 'talentos', 'historia', 'idiomas', 'equipamento']);
  const big = /^(mod|ca$|pvAtual|nivel|iniciativa|velocidade|percepcao|proficiencia|conj(Mod|CD|Ataque))/;
  for (const [key, value] of Object.entries(text)) write(key, value, big.test(key) ? 14 : key.startsWith('valor') || key === 'nome' ? 9 : 8, long.has(key));
  for (const key of checks) form.getCheckBox(FIELDS[key]).check();

  form.updateFieldAppearances(font);
  for (const [field, size] of filled) setFont(field, size);
  pdf.setTitle(`Ficha de ${input.char.name}`);
  return { bytes: await pdf.save(), overflow };
}

export async function downloadSheet(input) {
  let template;
  try {
    const response = await fetch(new URL('./assets/ficha-editavel.pdf', import.meta.url));
    if (!response.ok) throw new Error(`Ficha indisponível (${response.status})`);
    template = await response.arrayBuffer();
  } catch (e) {
    e.isNetwork = true;
    throw e;
  }
  const { bytes, overflow } = await fillSheet(input, template);
  if (overflow.length) console.warn('Texto não coube em:', overflow);
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `Ficha - ${input.char.name}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return { lostSymbols: losesSymbols(`${input.playerName}${input.playerNotes}`) };
}

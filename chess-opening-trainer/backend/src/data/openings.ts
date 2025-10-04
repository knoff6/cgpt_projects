import { OpeningLine } from '../types/session.js';

export const OPENING_LINES: OpeningLine[] = [
  {
    id: 'ruy-lopez-mainline',
    name: 'Ruy Lopez, Morphy Defense',
    eco: 'C84',
    description: 'Classical Ruy Lopez main line emphasizing central control and rapid development.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7'],
    playerColor: 'white'
  },
  {
    id: 'italian-giuoco-piano',
    name: 'Italian Game, Giuoco Piano',
    eco: 'C50',
    description: 'Quiet Italian structure leading to slow maneuvering and symmetrical pawn play.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6'],
    playerColor: 'white'
  },
  {
    id: 'sicilian-najdorf',
    name: 'Sicilian Defense, Najdorf Variation',
    eco: 'B90',
    description: 'Dynamic Sicilian system featuring ...a6 to control the b5 square.',
    startingMoves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'a6'],
    playerColor: 'black'
  },
  {
    id: 'sicilian-dragon',
    name: 'Sicilian Defense, Dragon Variation',
    eco: 'B70',
    description: 'Hypermodern Sicilian structure with ...g6 and strong kingside fianchetto.',
    startingMoves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6'],
    playerColor: 'black'
  },
  {
    id: 'sicilian-scheveningen',
    name: 'Sicilian Defense, Scheveningen',
    eco: 'B80',
    description: 'Flexible pawn structure with ...e6 and ...d6 guarding key central squares.',
    startingMoves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'e6'],
    playerColor: 'black'
  },
  {
    id: 'sicilian-sveshnikov',
    name: 'Sicilian Defense, Sveshnikov',
    eco: 'B33',
    description: 'Modern Sicilian line challenging the knight on d4 early with ...e5.',
    startingMoves: ['e4', 'c5', 'Nf3', 'Nc6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'e5'],
    playerColor: 'black'
  },
  {
    id: 'sicilian-accelerated-dragon',
    name: 'Sicilian Defense, Accelerated Dragon',
    eco: 'B35',
    description: 'Dragon structure without ...d6 enabling a faster ...d5 break.',
    startingMoves: ['e4', 'c5', 'Nf3', 'Nc6', 'd4', 'cxd4', 'Nxd4', 'g6', 'Nc3', 'Bg7'],
    playerColor: 'black'
  },
  {
    id: 'french-classical',
    name: 'French Defense, Classical',
    eco: 'C14',
    description: 'Solid French setup where Black develops the knight to f6 attacking e4.',
    startingMoves: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e5', 'Nfd7'],
    playerColor: 'black'
  },
  {
    id: 'french-winawer-trap',
    name: 'French Defense, Winawer Poisoned Pawn',
    eco: 'C18',
    trapName: 'Poisoned Pawn Trap',
    description: 'Sharp Winawer line where inaccurate play leads to quick material loss.',
    startingMoves: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Bb4', 'e5', 'c5', 'a3', 'Bxc3+'],
    playerColor: 'black'
  },
  {
    id: 'caro-kann-classical',
    name: 'Caro-Kann Defense, Classical',
    eco: 'B18',
    description: 'Caro-Kann line with ...Bf5 and calm structural play.',
    startingMoves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg6'],
    playerColor: 'black'
  },
  {
    id: 'caro-kann-advance-trap',
    name: 'Caro-Kann, Advance Variation',
    eco: 'B12',
    trapName: 'Milner-Barry Gambit Trap',
    description: 'Aggressive gambit idea punishing natural development from Black.',
    startingMoves: ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'c4', 'e6', 'Nc3', 'Ne7'],
    playerColor: 'black'
  },
  {
    id: 'kings-gambit-fischer',
    name: "King's Gambit Accepted, Fischer Defense",
    eco: 'C34',
    description: 'Critical defense to the King’s Gambit featuring ...d6 and ...g5.',
    startingMoves: ['e4', 'e5', 'f4', 'exf4', 'Nf3', 'd6', 'd4', 'g5', 'h4', 'g4'],
    playerColor: 'black'
  },
  {
    id: 'kings-gambit-muzio',
    name: "King's Gambit, Muzio Gambit",
    eco: 'C37',
    trapName: 'Muzio Sacrifice',
    description: 'White sacrifices a piece for rapid development and attack on f7.',
    startingMoves: ['e4', 'e5', 'f4', 'exf4', 'Nf3', 'g5', 'Bc4', 'g4', 'O-O', 'gxf3'],
    playerColor: 'black'
  },
  {
    id: 'queens-gambit-orthodox',
    name: "Queen's Gambit Declined, Orthodox",
    eco: 'D60',
    description: 'Classical QGD line with solid central structure and minor piece development.',
    startingMoves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O'],
    playerColor: 'black'
  },
  {
    id: 'slav-defense-main',
    name: 'Slav Defense, Main Line',
    eco: 'D15',
    description: 'Slav setup reinforcing d5 with c6 and challenging white’s center.',
    startingMoves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5'],
    playerColor: 'black'
  },
  {
    id: 'semi-slav-meran',
    name: 'Semi-Slav Defense, Meran Variation',
    eco: 'D46',
    description: 'Hybrid Slav/QGD structure leading to rich middlegame tactics.',
    startingMoves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'c6', 'e3', 'Nbd7'],
    playerColor: 'black'
  },
  {
    id: 'nimzo-indian-classical',
    name: 'Nimzo-Indian Defense, Classical',
    eco: 'E32',
    description: 'Nimzo structure targeting doubled c-pawns and rapid development.',
    startingMoves: ['d4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'O-O', 'a3', 'Bxc3+'],
    playerColor: 'black'
  },
  {
    id: 'kings-indian-main',
    name: "King's Indian Defense, Mar del Plata",
    eco: 'E99',
    description: 'Sharp KID line with opposite-wing attacks.',
    startingMoves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Nf3', 'O-O', 'Be2', 'e5'],
    playerColor: 'black'
  },
  {
    id: 'grunfeld-russian',
    name: 'Grünfeld Defense, Russian System',
    eco: 'D97',
    description: 'Hypermodern Grünfeld structure focusing on pressure against d4.',
    startingMoves: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'd5', 'Nf3', 'Bg7', 'Qb3', 'dxc4'],
    playerColor: 'black'
  },
  {
    id: 'english-symmetrical',
    name: 'English Opening, Symmetrical Variation',
    eco: 'A30',
    description: 'Flexible double c-pawn setup allowing transpositions.',
    startingMoves: ['c4', 'c5', 'Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7', 'e3', 'e6'],
    playerColor: 'black'
  },
  {
    id: 'english-four-knights',
    name: 'English Opening, Four Knights',
    eco: 'A28',
    description: 'Balanced development with knights on c3/f3 and c6/f6.',
    startingMoves: ['c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'g3', 'Bb4', 'Bg2', 'O-O'],
    playerColor: 'black'
  },
  {
    id: 'catalan-open',
    name: 'Catalan Opening, Open Variation',
    eco: 'E05',
    description: 'Gambit-style Catalan line where Black captures on c4 early.',
    startingMoves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'dxc4', 'Nf3', 'a6'],
    playerColor: 'black'
  },
  {
    id: 'catalan-closed',
    name: 'Catalan Opening, Closed Variation',
    eco: 'E07',
    description: 'Black holds the center with ...c6 and keeps the pawn chain intact.',
    startingMoves: ['d4', 'Nf6', 'c4', 'e6', 'g3', 'd5', 'Bg2', 'Be7', 'Nf3', 'O-O'],
    playerColor: 'black'
  },
  {
    id: 'vienna-frankenstein-dracula',
    name: 'Vienna Game, Frankenstein-Dracula',
    eco: 'C27',
    trapName: 'Frankenstein-Dracula Trap',
    description: 'Spectacular tactical line after early queen sorties.',
    startingMoves: ['e4', 'e5', 'Nc3', 'Nf6', 'Bc4', 'Nxe4', 'Qh5', 'Nd6', 'Bb3', 'Be7'],
    playerColor: 'white'
  },
  {
    id: 'evans-gambit-main',
    name: 'Evans Gambit, Main Line',
    eco: 'C51',
    description: 'Aggressive gambit offering b4 pawn for rapid initiative.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4', 'Bxb4', 'c3', 'Ba5'],
    playerColor: 'white'
  },
  {
    id: 'scotch-game-main',
    name: 'Scotch Game, Classical',
    eco: 'C45',
    description: 'Early center confrontation after d4 and cxd4.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5', 'Be3', 'Qf6'],
    playerColor: 'white'
  },
  {
    id: 'petroff-classical',
    name: 'Petroff Defense, Classical',
    eco: 'C42',
    description: 'Symmetrical defense where Black neutralizes e4 early.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nf6', 'Nxe5', 'd6', 'Nf3', 'Nxe4', 'd4', 'd5'],
    playerColor: 'white'
  },
  {
    id: 'pirc-austrian',
    name: 'Pirc Defense, Austrian Attack',
    eco: 'B09',
    description: 'Aggressive setup with f4 and Be3 targeting the kingside.',
    startingMoves: ['e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'f4', 'Bg7', 'Nf3', 'O-O'],
    playerColor: 'white'
  },
  {
    id: 'modern-defense-robatsch',
    name: 'Modern Defense, Robatsch',
    eco: 'B06',
    description: 'Flexible hypermodern setup inviting White to occupy the center.',
    startingMoves: ['e4', 'g6', 'd4', 'Bg7', 'Nc3', 'd6', 'Nf3', 'a6', 'Be2', 'Nd7'],
    playerColor: 'black'
  },
  {
    id: 'scandinavian-main',
    name: 'Scandinavian Defense, Main Line',
    eco: 'B01',
    description: 'Direct counterattack on e4 with early queen development.',
    startingMoves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'c6', 'Nf3', 'Bf5'],
    playerColor: 'black'
  },
  {
    id: 'scandinavian-portuguese',
    name: 'Scandinavian Defense, Portuguese Variation',
    eco: 'B01',
    description: 'Sharp Scandinavian line featuring a quick ...Bg4 pin.',
    startingMoves: ['e4', 'd5', 'exd5', 'Nf6', 'c4', 'Bg4', 'Be2', 'Bxe2', 'Nxe2', 'c6'],
    playerColor: 'black'
  },
  {
    id: 'dutch-leningrad',
    name: 'Dutch Defense, Leningrad',
    eco: 'A88',
    description: 'Dutch setup with kingside fianchetto and central control.',
    startingMoves: ['d4', 'f5', 'g3', 'Nf6', 'Bg2', 'g6', 'c4', 'Bg7', 'Nc3', 'O-O'],
    playerColor: 'black'
  },
  {
    id: 'benko-gambit',
    name: 'Benko Gambit, Accepted',
    eco: 'A57',
    description: 'Queenside pawn sacrifice for long-term pressure on the a- and b-files.',
    startingMoves: ['d4', 'Nf6', 'c4', 'c5', 'd5', 'b5', 'cxb5', 'a6', 'bxa6', 'Bxa6'],
    playerColor: 'black'
  },
  {
    id: 'benoni-modern',
    name: 'Modern Benoni, Main Line',
    eco: 'A70',
    description: 'Asymmetrical pawn structure leading to sharp play.',
    startingMoves: ['d4', 'Nf6', 'c4', 'c5', 'd5', 'e6', 'Nc3', 'exd5', 'cxd5', 'd6'],
    playerColor: 'black'
  },
  {
    id: 'kings-indian-attack',
    name: "King's Indian Attack vs French Setup",
    eco: 'A07',
    description: 'White fianchettos and prepares e4-e5 break against a French-like structure.',
    startingMoves: ['Nf3', 'd5', 'g3', 'c5', 'Bg2', 'Nc6', 'O-O', 'e5', 'd3', 'Nf6'],
    playerColor: 'white'
  },
  {
    id: 'alekhine-four-pawns',
    name: 'Alekhine Defense, Four Pawns Attack',
    eco: 'B03',
    description: 'Space-gaining pawn storm confronting the Alekhine immediately.',
    startingMoves: ['e4', 'Nf6', 'e5', 'Nd5', 'd4', 'd6', 'c4', 'Nb6', 'f4', 'dxe5'],
    playerColor: 'white'
  },
  {
    id: 'philidor-opera-trap',
    name: 'Philidor Defense, Opera Trap',
    eco: 'C41',
    trapName: 'Opera Trap',
    description: 'Famous trap punishing early queen moves in the Philidor Defense.',
    startingMoves: ['e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5', 'Bxf3', 'Qxf3', 'dxe5'],
    playerColor: 'white'
  },
  {
    id: 'budapest-fajarowicz',
    name: 'Budapest Gambit, Fajarowicz Variation',
    eco: 'A51',
    description: 'Offbeat gambit where Black sacrifices a knight for development.',
    startingMoves: ['d4', 'Nf6', 'c4', 'e5', 'dxe5', 'Ne4', 'a3', 'Nc6', 'Nf3', 'd6'],
    playerColor: 'black'
  },
  {
    id: 'albin-lasker-trap',
    name: 'Albin Countergambit, Lasker Trap',
    eco: 'D08',
    trapName: 'Lasker Trap',
    description: 'Trap featuring a smothered mate threat with ...Qh4+.',
    startingMoves: ['d4', 'd5', 'c4', 'e5', 'dxe5', 'd4', 'Nf3', 'Nc6', 'g3', 'Be6'],
    playerColor: 'black'
  },
  {
    id: 'smith-morra-accepted',
    name: 'Smith-Morra Gambit Accepted',
    eco: 'B21',
    description: 'White sacrifices c-pawn for rapid development against the Sicilian.',
    startingMoves: ['e4', 'c5', 'd4', 'cxd4', 'c3', 'dxc3', 'Nxc3', 'Nc6', 'Nf3', 'd6'],
    playerColor: 'white'
  },
  {
    id: 'najdorf-poisoned-pawn',
    name: 'Najdorf, Poisoned Pawn Variation',
    eco: 'B97',
    description: 'Sharp Najdorf line where Black grabs the b2 pawn with the queen.',
    startingMoves: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'a6', 'Bg5', 'Qb6'],
    playerColor: 'black'
  },
  {
    id: 'scholars-mate-trap',
    name: 'Scholar’s Mate Pattern',
    trapName: 'Scholar’s Mate',
    description: 'Classic beginner trap targeting f7 quickly.',
    startingMoves: ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6', 'Qxf7#'],
    playerColor: 'white'
  },
  {
    id: 'fishing-pole-trap',
    name: 'Ruy Lopez, Fishing Pole Trap',
    trapName: 'Fishing Pole',
    description: 'Black sets a kingside trap with the knight sacrifice on g4.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Ng4', 'h3', 'h5'],
    playerColor: 'black'
  },
  {
    id: 'elephant-trap',
    name: 'Queen’s Gambit Declined, Elephant Trap',
    trapName: 'Elephant Trap',
    description: 'Punishes greedy capture on d5 leading to a skewer.',
    startingMoves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'cxd5', 'exd5', 'Nxd5', 'Nxd5', 'Bxd8', 'Bb4+'],
    playerColor: 'black'
  },
  {
    id: 'fried-liver-attack',
    name: 'Italian Game, Fried Liver Attack',
    eco: 'C57',
    trapName: 'Fried Liver',
    description: 'White sacrifices a knight on f7 for a powerful attack.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5', 'Nxd5', 'Nxf7'],
    playerColor: 'white'
  },
  {
    id: 'legal-trap',
    name: 'Italian Game, Légal Trap',
    trapName: 'Légal Trap',
    description: 'Decoy knight sacrifice leading to back rank mate threats.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'd6', 'Nc3', 'Bg4', 'h3', 'Bh5', 'Nxe5'],
    playerColor: 'white'
  },
  {
    id: 'tarrasch-defense',
    name: 'Tarrasch Defense',
    eco: 'D34',
    description: 'Black accepts isolated pawn in exchange for piece activity.',
    startingMoves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'c5', 'cxd5', 'exd5', 'Nf3', 'Nc6'],
    playerColor: 'black'
  },
  {
    id: 'queens-indian-petrosian',
    name: "Queen's Indian Defense, Petrosian",
    eco: 'E12',
    description: 'Solid queen-side fianchetto defense against d4 openings.',
    startingMoves: ['d4', 'Nf6', 'c4', 'e6', 'Nf3', 'b6', 'g3', 'Bb7', 'Bg2', 'Be7'],
    playerColor: 'black'
  },
  {
    id: 'kings-gambit-falkbeer',
    name: "King's Gambit, Falkbeer Countergambit",
    eco: 'C31',
    description: 'Black counters the King’s Gambit by striking the center immediately.',
    startingMoves: ['e4', 'e5', 'f4', 'd5', 'exd5', 'e4', 'Nc3', 'Nf6', 'd3', 'Bb4'],
    playerColor: 'black'
  },
  {
    id: 'stonewall-attack',
    name: 'Stonewall Attack',
    eco: 'D00',
    description: 'White builds a dark-square pawn chain aiming for kingside assault.',
    startingMoves: ['d4', 'd5', 'e3', 'Nf6', 'Bd3', 'c5', 'c3', 'Nc6', 'f4', 'Bg4'],
    playerColor: 'white'
  },
  {
    id: 'birds-from-gambit',
    name: "Bird's Opening, From Gambit",
    eco: 'A02',
    description: 'White gambits the e-pawn to accelerate development against ...e5 setups.',
    startingMoves: ['f4', 'd5', 'e4', 'dxe4', 'Nc3', 'Nf6', 'Qe2', 'Nc6', 'Nxe4', 'Nd4'],
    playerColor: 'white'
  },
  {
    id: 'latvian-gambit',
    name: 'Latvian Gambit',
    eco: 'C40',
    description: 'Very sharp 1...f5 response to e4 seeking immediate attack.',
    startingMoves: ['e4', 'e5', 'Nf3', 'f5', 'Nxe5', 'Qf6', 'd4', 'd6', 'Nc4', 'fxe4'],
    playerColor: 'black'
  },
  {
    id: 'london-system',
    name: 'London System Main Line',
    eco: 'D02',
    description: 'Solid system setup with Bf4 and e3, resilient against many responses.',
    startingMoves: ['d4', 'd5', 'Nf3', 'Nf6', 'Bf4', 'e6', 'e3', 'c5', 'c3', 'Nc6'],
    playerColor: 'white'
  },
  {
    id: 'trompowsky-attack',
    name: 'Trompowsky Attack',
    eco: 'A45',
    description: 'Offbeat yet aggressive system with Bg5 on move two.',
    startingMoves: ['d4', 'Nf6', 'Bg5', 'Ne4', 'Bf4', 'd5', 'e3', 'c5', 'Bd3', 'Nc6'],
    playerColor: 'white'
  },
  {
    id: 'jobava-london',
    name: 'Jobava London System',
    eco: 'D00',
    trapName: 'Jobava Double Attack',
    description: 'Early Nc3 and Bf4 create mating nets if Black is careless.',
    startingMoves: ['d4', 'Nf6', 'Nc3', 'd5', 'Bf4', 'a6', 'e3', 'c5', 'dxc5', 'Nc6'],
    playerColor: 'white'
  },
  {
    id: 'englund-gambit-trap',
    name: 'Englund Gambit Trap',
    trapName: 'Hallucination Trap',
    description: 'Black sacrifices a pawn for tricks against an unprepared opponent.',
    startingMoves: ['d4', 'e5', 'dxe5', 'Nc6', 'Nf3', 'Qe7', 'Nc3', 'Nxe5', 'Nd5', 'Nxf3+'],
    playerColor: 'black'
  },
  {
    id: 'arrasco-trap',
    name: 'Sicilian Defense, Aragonez Trap',
    trapName: 'Aragonez Trap',
    description: 'Tactical Sicilian idea punishing natural developing moves.',
    startingMoves: ['e4', 'c5', 'Nf3', 'Nc6', 'd4', 'cxd4', 'Nxd4', 'e5', 'Nb5', 'a6'],
    playerColor: 'black'
  },
  {
    id: 'blackmar-diemer-gambit',
    name: 'Blackmar-Diemer Gambit',
    eco: 'D00',
    description: 'Romantic gambit with rapid development and attacking chances.',
    startingMoves: ['d4', 'd5', 'e4', 'dxe4', 'Nc3', 'Nf6', 'Bg5', 'Bf5', 'f3', 'exf3'],
    playerColor: 'white'
  },
  {
    id: 'grob-attack',
    name: 'Grob Attack Trap Line',
    trapName: 'Spike Trap',
    description: 'Unusual opening that can lead to quick tactics on the g-file.',
    startingMoves: ['g4', 'd5', 'Bg2', 'c6', 'c4', 'e5', 'cxd5', 'cxd5', 'Qb3', 'Ne7'],
    playerColor: 'white'
  },
  {
    id: 'accelerated-london',
    name: 'Accelerated London vs King’s Indian Setup',
    description: 'System approach where White combines London ideas with c4 pressure.',
    startingMoves: ['d4', 'Nf6', 'Bf4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Qd2', 'O-O'],
    playerColor: 'white'
  },
  {
    id: 'perrison-trap',
    name: 'Scotch Game, Perrison Trap',
    trapName: 'Perrison Trap',
    description: 'Tactical shot in the Scotch punishing early queen development.',
    startingMoves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Bc4', 'Bc5', 'c3', 'dxc3', 'Bxf7+'],
    playerColor: 'white'
  }
];

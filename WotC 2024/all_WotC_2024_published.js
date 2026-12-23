if (sheetVersion < 24002001) { throw "This add-on script was made for a newer version of the sheet (v24.2.1). Please use the latest version and try again.\n\nYou can get the different versions at www.flapkan.com.\n\nFrom v24.0.0 onwards, the sheet uses the 2024 (5.5e) rules, while lower versions use the 5e (2014) rules."; };

var iFileName = "all_WotC_2024_published.js";
RequiredSheetVersion("24.2.1");

// pub_20240917_PHB.js
// This file adds material from the 2024 Player's Handbook that isn't in the SRD v5.2.1 to MPMB's Character Record Sheet for 5.5e

/* Star characters that work well on the sheet
 https://symbl.cc/en/unicode-table/#dingbats
 ★  "\u2605"	Star (five-point)			Monk
 ✦  "\u2726"	Four-point star
 ✱  "\u2731"	Heavy Asterisk (very similar to six-point star at a distance)
 ✶  "\u2736"	Six-point star				Sorcerer
 ✸  "\u2738"	Heavy Eight-point star		Wizard
 ❋  "\u274B"	Heavy Eight Teardrop-Spoked Propeller Asterisk
 ✽  "\u273D"	Heavy Teardrop-Spoked Asterisk	Ranger
 ♥  "\u2665"	Heart Suit
 ♦  "\u2666"	Diamond Suit
 ♪  "\u266A"	Eight Note					Bard
 */

// Define the source
SourceList["PHB24"] = {
	name: "2024 Player's Handbook",
	abbreviation: "PHB'24",
	abbreviationSpellsheet: "PH",
	group: "Primary Sources",
	url: "https://marketplace.dndbeyond.com/core-rules/3709000",
	date: "2024/09/17",
};

// Barbarian Subclasses
AddSubClass("barbarian", "wild heart", {
	regExpSearch: /^(?=.*barbarian)(?=.*wild)(?=.*heart).*$/i,
	subname: "Path of the Wild Heart",
	subnameShort: "Wild Heart",
	source: [["PHB24", 55]],
	abilitySave: 5,
	features: {
		"subclassfeature3": {
			name: "Animal Speaker",
			source: [["PHB24", 55]],
			minlevel: 3,
			description: levels.map(function (n) {
				return n < 14 ? desc("I can cast *Beast Sense* and *Speak with Animals* using Wisdom, but only as Rituals.") : " [*Beast Sense* \x26 *Speak with Animals* as Ritual]";
			}),
			spellcastingBonus: [{
				name: "Animal Speaker",
				spells: ["beast sense", "speak with animals"],
				selection: ["beast sense", "speak with animals"],
				times: 2,
				firstCol: SpellRitualTag,
				spellcastingAbility: 5,
			}],
			spellChanges: {
				"beast sense": {
					time: "10 min",
					timeFull: "Only cast as a Ritual",
					changes: "Using my Animal Speaker feature, I can cast *Beast Sense*, but only as a Ritual.",
				},
				"speak with animals": {
					time: "10 min",
					timeFull: "Only cast as a Ritual",
					changes: "Using my Animal Speaker feature, I can cast *Speak with Animals*, but only as a Ritual.",
				},
			},
		},
		"subclassfeature3.1": {
			name: "Rage of the Wilds",
			source: [["PHB24", 55]],
			minlevel: 3,
			description: desc([
				"Whenever I enter Rage, I can gain one of the following benefits during that Rage.",
				" \u2022 ***Bear***. Resistance to all damage types except Force, Necrotic, Psychic, and Radiant.",
				" \u2022 ***Eagle***. Can Disengage or Dash when entering Rage. As Bonus Action, take both actions.",
				" \u2022 ***Wolf***. Allies have Advantage on attack rolls against any enemy within 5 ft of me.",
			]),
		},
		"subclassfeature6": {
			name: "Aspect of the Wilds",
			source: [["PHB24", 55]],
			minlevel: 6,
			description: ' #[Select option with "Choose Feature"]#' + desc('Use the "Choose Feature" button to select which aspect (Owl, Panther, or Salmon) is currently active and automated, or select to show all of them but have none of them added to the automation.'),
			choices: ["Owl", "Panther", "Salmon", "show all (bonuses not automated)"],
			"owl": {
				name: "Owl Aspect of the Wilds",
				description: desc([
					"I have Darkvision 60 ft. If I already have Darkvision, its range increases with 60 ft instead.",
					"After I finish a Long Rest, I can switch to: ***Panther*** (Climb Speed) or ***Salmon*** (Swim Speed).",
				]),
				vision: [["Darkvision", "fixed 60"], ["Darkvision", "+60"]],
			},
			"panther": {
				name: "Panther Aspect of the Wilds",
				description: desc([
					"I have a Climb Speed equal to my Speed.",
					"After I finish a Long Rest, I can switch to: ***Owl*** (+60 ft Darkvision) or ***Salmon*** (Swim Speed).",
				]),
				speed: { climb: { spd: "walk", enc: "walk" } },
			},
			"salmon": {
				name: "Salmon Aspect of the Wilds",
				description: desc([
					"I have a Swim Speed equal to my Speed.",
					"After I finish a Long Rest, I can switch to: ***Owl*** (+60ft Darkvision) or ***Panther*** (Climb Speed).",
				]),
				speed: { swim: { spd: "walk", enc: "walk" } },
			},
			"show all (bonuses not automated)": {
				name: "Aspect of the Wilds",
				description: desc("I gain one option, which I can change when I finish a Long Rest. ***Owl***. +60 ft Darkvision. ***Panther***. Climb Speed equal to my Speed. ***Salmon***. Swim Speed equal to my Speed."),
			},
		},
		"subclassfeature10": {
			name: "Nature Speaker",
			source: [["PHB24", 55]],
			minlevel: 10,
			description: levels.map(function (n) {
				return n < 10 ? "" : n < 14 ? desc("I can cast *Commune with Nature* using Wisdom, but only as a Ritual.") : " [*Commune with Nature* as Ritual]";
			}),
			spellcastingBonus: [{
				name: "Nature Speaker",
				spells: ["commune with nature"],
				selection: ["commune with nature"],
				firstCol: SpellRitualTag,
			}],
			spellChanges: {
				"commune with nature": {
					time: "11 min",
					timeFull: "Only cast as a Ritual",
					changes: "Using my Nature Speaker feature, I can cast *Commune with Nature*, but only as a Ritual.",
				},
			},
		},
		"subclassfeature14": {
			name: "Power of the Wilds",
			source: [["PHB24", 55]],
			minlevel: 14,
			description: " [choose one benefit per Rage]" + desc([
				" \u2022 ***Falcon***. I have a Fly Speed equal to my Speed if I'm not wearing any armor.",
				" \u2022 ***Lion***. Enemies within 5 ft of me have Disadvantage on attacks against others than me.",
				" \u2022 ***Ram***. When I hit a Large or smaller creature with a melee attack, I can knock it Prone.",
			]),
		},
	},
}, true);
AddSubClass("barbarian", "world tree", {
	regExpSearch: /^(?=.*barbarian)((?=.*world)(?=.*tree)|(?=.*yggdrasil)).*$/i,
	subname: "Path of the World Tree",
	subnameShort: "World Tree",
	source: [["PHB24", 56]],
	features: {
		"subclassfeature3": {
			name: "Vitality of the Tree",
			source: [["PHB24", 56]],
			minlevel: 3,
			description: levels.map(function (n) {
				var rageDamage = n < 9 ? 2 : n < 16 ? 3 : 4;
				return desc("When I enter Rage, I gain " + n + " Temp HP (level). At the start of my turn while in Rage, I can give another within 10 ft " + rageDamage + "d6 Temp HP (1d6 per Rage damage) until my Rage ends.");
			}),
			additional: levels.map(function (n) {
				return n < 3 ? "" : "me " + n + ", others " + (n < 9 ? 2 : n < 16 ? 3 : 4) + "d6 Temp HP";
			}),
		},
		"subclassfeature6": {
			name: "Branches of the Tree",
			source: [["PHB24", 56]],
			minlevel: 6,
			description: desc("As a Reaction while in Rage when a creature I can see starts its turn within 30 ft, I can have it make a Strength save or teleport it to the empty space of my choice nearest to me that I can see. After it teleports, I can reduce its Speed to 0 until the end of its turn."),
			action: [["reaction", " (in Rage)"]],
			additional: "DC 8 + Str mod + Prof Bonus",
		},
		"subclassfeature10": {
			name: "Battering Roots",
			source: [["PHB24", 56]],
			minlevel: 10,
			description: desc("On my turn, I have +10 ft reach with Heavy and Versatile melee weapons. With those, I can use the Push or Topple mastery in addition to a different mastery I'm using with it."),
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.isMeleeWeapon && /heavy|versatile/i.test(fields.Description)) {
							var text = "+10 ft reach on my turn";
							if (!/\b(topple|push)\b/i.test(fields.Description)) {
								text = "Push or Topple; " + text;
							} else if (!/\bpush\b/i.test(fields.Description)) {
								text = "Push; " + text;
							} else if (!/\btopple\b/i.test(fields.Description)) {
								text = "Topple; " + text;
							}
							fields.Description += (fields.Description ? "; " : "") + text;
						}
					},
					"Heavy and Versatile melee weapons get the Push and Topple masteries added to their description if they don't already have it. With those weapons, I have +10 ft reach on my turn.",
				],
			},
		},
		"subclassfeature14": {
			name: "Travel along the Tree",
			source: [["PHB24", 56]],
			minlevel: 14,
			description: desc("When I enter Rage and as a Bonus Action during, I can teleport up to 60 ft to an empty space I can see. Once per Rage, I can teleport up to 150 ft and bring along up to 6 willing creatures within 10 ft, who each arrive in an empty space of my choice within 10 ft of " + (typePF ? "where I arrive." : "me.")),
			action: [["bonus action", " (in Rage)"]],
			usages: 1,
			recovery: "Rage",
			additional: "150 ft \x26 bring 6",
		},
	},
}, true);
AddSubClass("barbarian", "zealot", {
	regExpSearch: /zealot/i,
	subname: "Path of the Zealot",
	subnameShort: "Zealot",
	fullname: "Zealot",
	source: [["PHB24", 57]],
	features: {
		"subclassfeature3": {
			name: "Divine Fury",
			source: [["PHB24", 57]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc("While in Rage, the first creature I hit with a weapon or Unarmed Strike on my turn takes +1d6 + " + Math.floor(n / 2) + " (half level) Necrotic or Radiant damage; I choose the type each time.");
			}),
			additional: levels.map(function (n) {
				return n < 3 ? "" : "+1d6 + " + Math.floor(n / 2) + " damage";
			}),
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						var lvl = classes.known.barbarian ? classes.known.barbarian.level : false;
						if (lvl && (v.isWeapon || v.baseWeaponName === "unarmed strike") && /\brage\b/i.test(v.WeaponTextName)) {
							fields.Description += (fields.Description ? "; " : "") + "1/turn +1d6+" + Math.floor(lvl / 2) + " Necrotic/Radiant dmg";
						}
					},
					"",
				],
			},
		},
		"subclassfeature3.1": {
			name: "Warrior of the Gods",
			source: [["PHB24", 57]],
			minlevel: 3,
			description: desc("As a Bonus Action, I can expend dice from my pool of d12s to regain HP equal to their roll."),
			usages: levels.map(function (n) {
				return n < 3 ? "" : (n < 6 ? 4 : n < 12 ? 5 : n < 17 ? 6 : 7) + "d12 per ";
			}),
			recovery: "Long Rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature6": {
			name: "Fanatical Focus",
			source: [["PHB24", 57]],
			minlevel: 6,
			description: levels.map(function (n) {
				var rageDamageBonus = n < 9 ? 2 : n < 16 ? 3 : 4;
				return n < 6 ? "" : desc("Once per Rage, I can reroll a failed save with a +" + rageDamageBonus + " (Rage damage), but must use the result.");
			}),
			additional: levels.map(function (n) {
				var rageDamageBonus = n < 9 ? 2 : n < 16 ? 3 : 4;
				return n < 6 ? "" : "reroll save with +" + rageDamageBonus;
			}),
			usages: "1\xD7 each ",
			recovery: "Rage",
		},
		"subclassfeature10": {
			name: "Zealous Presence",
			source: [["PHB24", 57]],
			minlevel: 10,
			description: desc("As a Bonus Action, I can give up to 10 creatures of my choice within 60 ft Adv on attacks and saves until my next turn starts. I can expend a use of Rage to restore use of this action."),
			usages: 1,
			recovery: "Long Rest",
			altResource: "Rage",
			action: [["bonus action", ""]],
		},
		"subclassfeature14": {
			name: "Rage of the Gods",
			source: [["PHB24", 57]],
			minlevel: 14,
			description: levels.map(function (n) {
				return n < 14 ? "" : desc("When I enter Rage, I can gain benefits for 1 minute or until I'm at 0 HP. ***Fly Speed*** equal to my Speed. ***Resistance*** to Necrotic, Psychic, and Radiant. ***Revivification***. As a Reaction when a creature within 30 ft drops to 0 HP, I can expend a Rage use to give it " + n + " HP (level).");
			}),
			usages: 1,
			recovery: "Long Rest",
			action: [["reaction", " (Revivification)"]],
		},
	},
}, true);

// Bard Subclasses
AddSubClass("bard", "dance", {
	regExpSearch: /^(?=.*(college|bard|minstrel|troubadour|jongleur))(?=.*dance).*$/i,
	subname: "College of Dance",
	subnameShort: "Dance",
	source: [["PHB24", 64]],
	features: {
		"subclassfeature3": {
			name: "Dazzling Footwork",
			source: [["PHB24", 64]],
			minlevel: 3,
			description: desc([
				"While I'm not wearing armor or wielding a Shield, I gain the following benefits.",
				"***Dance Virtuoso***. I have Advantage on any Charisma (Performance) checks involving dancing.",
				"***Unarmored Defense***. My AC is 10 + Dexterity modifier + Charisma modifier.",
				"***Agile Strikes***. When I use Bardic Inspiration as part of an action, Bonus Action, or Reaction, I can make one Unarmed Strike as part of that action, Bonus Action, or Reaction.",
				"***Bardic Damage***. My Unarmed Strikes can use Dexterity and deal damage equal to my BID.",
			]),
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						var n = classes.known.bard ? classes.known.bard.level : false;
						if (n && v.baseWeaponName.indexOf("unarmed strike") !== -1) {
							// Set the ability to the highest of Str and Dex, if currently one of those or lower than Str or Dex
							if (fields.Mod === 1 || fields.Mod === 2 || What(AbilityScores.abbreviations[fields.Mod - 1] + " Mod") < What(AbilityScores.abbreviations[v.StrDex - 1] + " Mod")) {
								fields.Mod = v.StrDex;
							}
							// Improve the damage die if there is one and the Bardic Inspiration Die is better
							var bardInspDie = n < 5 ? 6 : n < 10 ? 8 : n < 15 ? 10 : 12;
							var rxDice = /(\d+)d?(\d*)/;
							if (rxDice.test(fields.Damage_Die)) {
								var curDie = fields.Damage_Die.match(rxDice);
								var curDieSize = Math.max(Number(curDie[1]), 1) * Math.max(Number(curDie[2]), 1);
								if (curDieSize < bardInspDie) {
									fields.Damage_Die = fields.Damage_Die.replace(curDie[0], "1d" + bardInspDie);
								}
							}
						}
					},
					"Unarmed Strikes can use Dexterity and deal Bardic Inspiration Die damage.",
				],
			},
			armorOptions: [{
				regExpSearch: /justToAddToDropDownAndAffectWildShape/,
				name: "Unarmored Defense (Cha)",
				source: [["PHB24", 64]],
				ac: "10+Cha",
				affectsWildShape: true,
				selectNow: true,
			}],
		},
		"subclassfeature6": {
			name: "Inspiring Movement",
			source: [["PHB24", 64]],
			minlevel: 6,
			description: desc("As a Reaction when an enemy I can see ends its turn within 5 ft, I can expend a use of Bardic Inspiration to move up to half my Speed without provoking Opportunity Attacks. Then one ally of my choice within 30 ft can do the same with their Reaction."),
			additional: "1 Bardic Inspiration",
			action: [["reaction", " (1 BID)"]],
		},
		"subclassfeature6.1": {
			name: "Tandem Footwork",
			source: [["PHB24", 64]],
			minlevel: 6,
			description: desc("When I roll Initiative and I'm not Incapacitated, I can expend and roll one Bardic Inspiration Die and add it to the Initiative of every ally within 30 ft that can see or hear me."),
			additional: "1 Bardic Inspiration",
		},
		"subclassfeature14": {
			name: "Leading Evasion",
			source: [["PHB24", 65]],
			minlevel: 14,
			description: " [if not Incapacitated]" + desc([
				"When I make a Dex save to halve damage, I instead take none if I succeed and half if I fail.",
				"I can share this benefit with creatures within 5 ft making the same save.",
			]),
			savetxt: { text: ["**Dex Save for Half**. *Failure:* half dmg, *Success:* no dmg"] },
		},
	},
}, true);
AddSubClass("bard", "glamour", {
	regExpSearch: /^(?=.*(college|bard|minstrel|troubadour|jongleur))(?=.*glamour).*$/i,
	subname: "College of Glamour",
	subnameShort: "Glamour",
	source: [["PHB24", 65]],
	features: {
		"subclassfeature3": {
			name: "Beguiling Magic",
			source: [["PHB24", 65]],
			minlevel: 3,
			description: desc("Immediately after I use a spell slot to cast an Enchantment or Illusion spell, I can have a creature I can see within 60 ft make a Wisdom save or be either Charmed or Frightened for 1 minute, repeating the save as each of its turns end. I can expend a Bardic Inspiration Die to restore use of this feature. I always have *Charm Person* and *Mirror Image* prepared."),
			usages: 1,
			recovery: "Long Rest",
			altResource: "BID",
			spellcastingBonus: [{
				name: "Beguiling Magic",
				spells: ["charm person", "mirror image"],
				selection: ["charm person", "mirror image"],
				times: 2,
				firstCol: "markedbox",
			}],
		},
		"subclassfeature3.1": {
			name: "Mantle of Inspiration",
			source: [["PHB24", 65]],
			minlevel: 3,
			description: desc([
				"As a Bonus Action, I can expend and roll a Bardic Inspiration Die to grant other creatures within 60 ft of me Temporary Hit Points equal to twice the number rolled, and then each can use its Reaction to move up to its Speed without provoking Opportunity Attacks.",
				"I can choose up to my Charisma modifier (minimum 1) number of creatures to affect.",
			]),
			additional: levels.map(function (n) {
				var bardInspDie = n < 5 ? 6 : n < 10 ? 8 : n < 15 ? 10 : 12;
				return n < 3 ? "" : "1 BID; 1d" + bardInspDie + " \xD7 2 Temp HP";
			}),
			action: [["bonus action", ""]],
		},
		"subclassfeature6": {
			name: "Mantle of Majesty",
			source: [["PHB24", 65]],
			minlevel: 6,
			description: desc("As a Bonus Action, I can take on an unearthly appearance for 1 minute, requiring Concentration. When I do so and as a Bonus Action during, I can cast *Command* without using a spell slot. Creatures Charmed by me automatically fail their save against it. I can expend a level 3+ spell slot (SS 3+) to restore use of this. I always have *Command* prepared."),
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 3+",
			spellcastingBonus: [{
				name: "Mantle of Majesty",
				spells: ["command"],
				selection: ["command", "command"],
				firstCol: "markedbox",
				times: 2,
			}],
			action: [["bonus action", ""]],
			spellChanges: {
				"command": {
					time: "Bns",
					description: "1 crea, save or use next turn only doing command: Approach, Drop, Flee, Grovel, or Halt; see book",
					changes: "Once per Long Rest I can use my Mantle of Majesty class feature to be able to cast *Command* as a Bonus Action for 1 minute. When cast this way, it doesn't require a spell slot, thus only affects a single creature.",
					firstCol: "Sp",
				},
			},
		},
		"subclassfeature14": {
			name: "Unbreakable Majesty",
			source: [["PHB24", 66]],
			minlevel: 14,
			description: desc([
				"As a Bonus Action, I can gain a majestic presence for 1 minute or until I'm Incapacitated.",
				"While active, whenever any creature hits me with an attack roll for the first time on a turn, it has to make a Charisma save or miss instead.",
			]),
			usages: 1,
			recovery: "Short Rest",
			action: [["bonus action", ""]],
		},
	},
}, true);
AddSubClass("bard", "valor", {
	regExpSearch: /^(?=.*(college|bard|minstrel|troubadour|jongleur))(?=.*valor).*$/i,
	subname: "College of Valor",
	subnameShort: "Valor",
	source: [["PHB24", 67]],
	attacks: [1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Combat Inspiration",
			source: [["PHB24", 67]],
			minlevel: 3,
			description: desc([
				"A creature that has a Bardic Inspiration Die (BID) from me can use it in one of these ways.",
				"***Defense***. As a Reaction when hit by an attack, it can add the BID to " + (typePF ? "its " : "") + "AC against that attack.",
				"***Offense***. After it hits with an attack roll, it can add the BID to that attack's damage.",
			]),
		},
		"subclassfeature3.1": {
			name: "Martial Training",
			source: [["PHB24", 67]],
			minlevel: 3,
			description: desc([
				"I have proficiency with Martial weapons, Medium armor, and Shields.",
				"I can use a Simple or Martial weapon as a Spellcasting Focus for my Bard spells.",
			]),
			armorProfs: [false, true, false, true],
			weaponProfs: [false, true],
		},
		"subclassfeature6": {
			name: "Extra Attack",
			source: [["PHB24", 67]],
			minlevel: 6,
			description: desc([
				"I can attack twice instead of once when I take the Attack action on my turn.",
				"I can cast a cantrip with a casting time of one action in place of one of those attacks.",
			]),
			action: [["action", "1 Attack and cast Cantrip"]],
		},
		"subclassfeature14": {
			name: "Battle Magic",
			source: [["PHB24", 67]],
			minlevel: 14,
			description: desc("As a Bonus Action after I cast a spell that takes an action, I can make one weapon attack."),
			action: [["bonus action", "Weapon attack (after cast spell)"]],
		},
	},
}, true);

// Cleric subclasses
AddSubClass("cleric", "light", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte))(?=.*\b(light|sun|shining)\b).*$/i,
	subname: "Light Domain",
	source: [["PHB24", 74]],
	features: {
		"subclassfeature3": {
			name: "Radiance of the Dawn",
			source: [["PHB24", 74]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc(
					"As a Magic action, I can use 1 CD and my Holy Symbol to emit a 30-ft Emanation of light that dispels magical Darkness within. Creatures of my choice in that area take 2d10 + " + n + " (Cleric level) Radiant damage. They can make a Constitution save to halve the damage."
				);
			}),
			spellcastingExtra: ["burning hands", "faerie fire", "scorching ray", "see invisibility", "daylight", "fireball", "arcane eye", "wall of fire", "flame strike", "scrying"],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "1 Channel Divinity; 2d10+" + n;
			}),
			action: [["action", " (Channel Divinity)"]],
		},
		"subclassfeature3.1": { // includes Improved Warding Flame
			name: "Warding Flame",
			source: [["PHB24", 74]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc(n < 6 ?
					"As a Reaction when a creature that I can see within 30 ft makes an attack, I can impose Disadvantage on the roll, causing light to flare before it hits or misses."
					:
					"As a Reaction when a creature that I can see within 30 ft makes an attack, I can impose Disadvantage on the roll and grant its target 2d6 + my Wisdom modifier Temporary HP."
				);
			}),
			action: [["reaction", ""]],
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: levels.map(function (n) {
				return n < 3 ? "" : n < 6 ? "Long Rest" : "Short Rest";
			}),
		},
		"subclassfeature6": {
			name: "Improved Warding Flame",
			source: [["PHB24", 75]],
			minlevel: 6,
			description: " [see Warding Flame]",
		},
		"subclassfeature17": {
			name: "Corona of Light",
			source: [["PHB24", 75]],
			minlevel: 17,
			description: desc([
				"As a Magic action, I can emit sunlight for 1 minute or until I dismiss it (no action).",
				"This sunlight is 60-ft radius Bright Light and 30 ft Dim Light beyond that.",
				"Enemies in the Bright Light have Disadvantage on their saving throws against my Radiance of the Dawn and any spell that deals Fire or Radiant damage.",
			]),
			action: [["action", ""]],
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
		},
	},
}, true);
AddSubClass("cleric", "trickery", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte))(?=.*(trickery|trickster|illusion)).*$/i,
	subname: "Trickery Domain",
	source: [["PHB24", 75]],
	features: {
		"subclassfeature3": {
			name: "Blessing of the Trickster",
			source: [["PHB24", 75]],
			minlevel: 3,
			description: desc("As a Magic action, I can give myself or an ally within 30 ft Advantage on Dexterity (Stealth) checks until I finish a Long Rest or use this feature again."),
			spellcastingExtra: ["charm person", "disguise self", "invisibility", "pass without trace", "hypnotic pattern", "nondetection", "confusion", "dimension door", "dominate person", "modify memory"],
			action: [["action", ""]],
		},
		"subclassfeature3.1": { // includes Trickster's Transposition and Improved Duplicity
			name: "Invoke Duplicity",
			source: [["PHB24", 75]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = [
					"As a Bonus Action, I can expend a Channel Divinity to create a perfect visual illusionary duplicate of myself (VID) in an unoccupied space that I can see within 30 ft.",
					"The VID is intangible, doesn't occupy its space, is animated, and mimics my expressions and gestures. The VID lasts for 1 minute or until I dismiss it (no action) or I'm Incapacitated.",
					" \u2022 ***Cast Spells***. I can cast spells as though I were in the VID's space, but use my own senses.",
					" \u2022 ***Distract***. When both I and the ID are within 5 ft of a creature that can see the ID, I have Advantage on attack rolls against the creature.",
					" \u2022 ***Move***. As a Bonus Action, I can move the VID up to 30 ft to an unoccupied space I can see within 120 ft.",
				];
				if (n >= 6) { // Trickster's Transposition
					txt[0] = "As a Bonus Action, I can expend 1 CD to create a visual illusionary duplicate of myself (VID) in an empty space that I can see within 30 ft. I can then teleport, swapping places with it.";
					txt[4] = txt[4].slice(0, -1) + " and, optionally, teleport to swap places with it.";
				}
				if (n >= 17) { // Improved Duplicity
					txt.splice(3, 1);
					txt = txt.concat([
						" \u2022 ***Shared Distraction***. Allies and I have Adv on attacks vs creatures within 5 ft of the VID.",
						" \u2022 ***Healing Illusion***. When the VID ends, I or another within 5 ft of it heals "  + n  + " HP (" + (typePF ? "Cleric " : "") + "level).",
					]);
				}
				return desc(txt);
			}),
			additional: "1 Channel Divinity",
			action: [["bonus action", " (1 CD/move)"]],
		},
		"subclassfeature6": {
			name: "Trickster's Transposition",
			source: [["PHB24", 76]],
			minlevel: 6,
			description: " [swap with VID, see above]" + desc(
				"Whenever I create or move the VID, I can teleport, swapping places with the VID."
			),
		},
		"subclassfeature17": {
			name: "Improved Duplicity",
			source: [["PHB24", 76]],
			minlevel: 17,
			description: " [improves Invoke Duplicity]",
		},
	},
}, true);
AddSubClass("cleric", "war", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte))(?=.*\b(war|fighting|conflict)\b).*$/i,
	subname: "War Domain",
	source: [["PHB24", 76]],
	features: {
		"subclassfeature3": {
			name: "Guided Strike",
			source: [["PHB24", 77]],
			minlevel: 3,
			description: desc("When I or a creature within 30 ft misses an attack, I can use 1 CD to give a +10 bonus to the roll, potentially causing it to hit. I must take a Reaction to use feature this on another."),
			spellcastingExtra: ["guiding bolt", "shield of faith", "magic weapon", "spiritual weapon", "crusader's mantle", "spirit guardians", "fire shield", "freedom of movement", "hold monster", "steel wind strike"],
			additional: "1 Channel Divinity",
			action: [["reaction", " on other (CD)"]],
		},
		"subclassfeature3.1": {
			name: "War Priest",
			source: [["PHB24", 77]],
			minlevel: 3,
			description: desc("As a Bonus Action, I can make one attack with a weapon or an Unarmed Strike."),
			action: [["bonus action", ""]],
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Short Rest",
		},
		"subclassfeature6": {
			name: "War God's Blessing",
			source: [["PHB24", 77]],
			minlevel: 6,
			description: desc([
				"I can cast *Shield of Faith* or *Spiritual Weapon* by expending 1 CD instead of a spell slot.",
				"When I cast either spell this way, it doesn't require Concentration and lasts for 1 minute or until I cast it again, become Incapacitated, or die.",
			]),
			additional: "1 Channel Divinity",
			spellcastingBonus: [{
				name: "War God's Blessing",
				spells: ["shield of faith", "spiritual weapon"],
				selection: ["shield of faith", "spiritual weapon"],
				times: 2,
				firstCol: "CD",
			}],
			spellChanges: {
				"shield of faith": {
					duration: "1 min/recast",
					changes: "Using War God's Blessing, I can cast this spell by expending a Channel Divinity instead of a spell slot. When cast this way, the spell doesn't require Concentration and lasts for 1 minute or until I cast it again, become Incapacitated, or die.",
				},
				"spiritual weapon": {
					duration: "1 min/recast",
					changes: "Using War God's Blessing, I can cast this spell by expending a Channel Divinity instead of a spell slot. When cast this way, the spell doesn't require Concentration, is cast at its lowest level, and lasts for 1 minute or until I cast it again, become Incapacitated, or die.",
					allowUpCasting: false,
				},
			},
		},
		"subclassfeature17": {
			name: "Avatar of Battle",
			source: [["PHB24", 77]],
			minlevel: 17,
			description: desc("I gain Resistance to Bludgeoning, Piercing, and Slashing damage."),
			dmgres: ["Bludgeoning", "Piercing", "Slashing"],
		},
	},
}, true);

// Druid Subclasses
AddSubClass("druid", "moon", {
	regExpSearch: /^(?=.*druid)((?=.*\bmoon\b)|((?=.*\bmany\b)(?=.*\bforms?\b))).*$/i,
	subname: "Circle of the Moon",
	subnameShort: "Moon",
	source: [["PHB24", 86]],
	features: {
		"subclassfeature3": {
			name: "Circle Forms",
			source: [["PHB24", 86]],
			minlevel: 3,
			description: desc("The max CR for my Wild Shape forms is my Druid level divided by 3. While in WS, my AC can be 13 + my Wisdom modifier. I gain 3\xD7 my Druid level in temp HP when I shape-shift."),
			wildshapePageInfo: {
				duration: ClassList.druid.features["wild shape"].wildshapePageInfo.duration,
				knownForms: ClassList.druid.features["wild shape"].wildshapePageInfo.knownForms,
				tempHP: levels.map(function (n) {
					return n < 3 ? n : n * 3;
				}),
				limitations: levels.map(function (n) {
					var CR = n < 3 ? "1/4" : Math.floor(n / 3);
					return n < 8 ? "max CR " + CR + ", no Fly Speed" : "CR " + CR + " or lower";
				}),
			},
			"wild shape rules": {
				name: "Circle Forms Wild Shape Rules",
				source: [["PHB24", "80-86"]],
				extraname: "Moon 3",
				description: levels.map(function (n) {
					if (n < 3) return "";
					var tempHP = n * 3;
					var duration = Math.floor(n / 2) + " hour" + (n > 3 ? "s" : "");
					var knownForms = n < 4 ? 4 : n < 8 ? 6 : 8;
					var CR = Math.floor(n / 3);
					var canFly = n < 8 ? "can't" : "can";
					return desc([
						"As a Bonus Action, I can expend a Wild Shape (WS) use to shape-shift into a known Beast form and gain **" + tempHP + " Temp HP** (3\xD7 Druid level). I stay in that form for **" + duration + "** (half Druid level), until I use Wild Shape again, end it as a Bonus Action, become Incapacitated, or die.",
						"I know **" + knownForms + " forms** of **max CR " + CR + "** (one-third Druid level) that **" + canFly + " have a Fly Speed**. " + (typePF ? "Whenever I finish" : "After") + " a Long Rest, I can change one known form for another eligible Beast form.",
						"In Wild Shape, I use the Beast's stats, but retain my type, HP, HD, Int, Wis, Cha, feats, class features, and ability to speak. I retain my skill and save proficiencies with my Prof Bonus and gain the beast's, using its bonus if higher. My AC is 13 + Wisdom modifier, unless the Beast's AC is higher. I can't cast spells except my Circle of the Moon Spells, but shape-shifting doesn't break concentration. I choose what equipment falls to the ground, merges, or stays worn.",
						"Use the Wild Shape page to track known forms and their stats.",
					]);
				}),
			},
			autoSelectExtrachoices: [{
				extrachoice: "wild shape rules",
			}],
			eval: function () {
				// Remove the Wild Shape Rules set by the default Wild Shape feature so they can be replaced by the ones from this feature
				ClassFeatureOptions(["druid", "wild shape", "wild shape rules", true], "remove");
			},
			removeeval: function (lvlA) {
				// Return the Wild Shape Rules from the default Wild Shape feature as the ones from this feature are removed, but the new level is still 2 or higher
				if (lvlA[1] >= 2) ClassFeatureOptions(["druid", "wild shape", "wild shape rules", true], "add");
			},
			calcChanges: {
				wildshapeCallback: [
					function (prefix, fieldNo, oWildshape, sCrea) {
						oWildshape.acOptions.push({
							name: "Circle of the Moon: Circle Forms",
							ac: "13+Wis",
						});
					},
					"While in Wild Shape, my AC equals 13 plus my Wisdom modifier if that total is higher than the Beast's AC.",
				],
			},
		},
		"subclassfeature3.1": {
			name: "Circle of the Moon Spells",
			source: [["PHB24", 86]],
			minlevel: 3,
			description: desc("I always have these spells prepared and can cast them even when I'm in a Wild Shape form."),
			spellcastingExtra: ["starry wisp", "cure wounds", "moonbeam", "conjure animals", "fount of moonlight", "mass cure wounds"],
		},
		"subclassfeature6": {
			name: "Improved Circle Forms",
			source: [["PHB24", 87]],
			minlevel: 6,
			description: desc("While in Wild Shape form, I gain ***Lunar Radiance***: my attacks can deal Radiant damage, and ***Increased Toughness***: I add my Wisdom modifier to my Constitution saving throws."),
			calcChanges: {
				wildshapeCallback: [
					function (prefix, fieldNo, oWildshape, sCrea) {
						oWildshape.save.Con.creature.bonus += "+Wis";
						if (!classes.known.druid) return;
						var regularLunarRadiance = classes.known.druid.level < 14;
						oWildshape.wildshapeTraits.push({
							name: "Lunar Radiance",
							description: regularLunarRadiance ? "(Moon 6). Attacks can deal Radiant." : "(Moon 14). Attacks can deal Radiant. Once per turn after a hit, deal +2d10 Radiant damage.",
							joinString: " ",
						});
					},
					"While in a Wild Shape form, I can have my attacks deal Radiant damage and I can add my Wisdom modifier to my Constitution saving throws. Once per turn from level 14 onwards, I can deal an extra 2d10 Radiant damage to a target I hit with a Wild Shape form's attack.",
				],
			},
		},
		"subclassfeature10": {
			name: "Moonlight Step",
			source: [["PHB24", 87]],
			minlevel: 10,
			description: levels.map(function (n) {
				return n < 10 ? "" : n < 14 ?
					desc("As a Bonus Action, I can teleport up to 30 ft to an empty space I can see, and I gain Adv on my next attack roll this turn. I can expend a level 2+ spell slot (SS 2+) to regain 1 use.") :
					desc("As a Bonus Action, I and a willing creature within 10 ft can teleport up to 30 ft to an empty space I can see, with the creature appearing within 10 ft of me. I then gain Adv on my next attack roll this turn. I can expend a level 2+ spell slot (SS 2+) to regain 1 use.");
			}),
			usages: typePF ? "" : "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			altResource: "SS 2+",
			recovery: "Long Rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature14": {
			name: "Lunar Form",
			source: [["PHB24", 87]],
			minlevel: 14,
			description: desc("***Improved Lunar Radiance***. Once per turn, I can deal +2d10 Radiant damage on a hit with a WS attack. ***Shared Moonlight***. I can bring along an ally with Moonlight Step, see above."),
		},
	},
}, true);
AddSubClass("druid", "sea", {
	regExpSearch: /^(?=.*druid)(?=.*\b(sea|waves|tides)\b).*$/i,
	subname: "Circle of the Sea",
	subnameShort: "Sea",
	source: [["PHB24", 87]],
	features: {
		"subclassfeature3": {
			name: "Wrath of the Sea",
			source: [["PHB24", 87]],
			minlevel: 3,
			description: levels.map(function (n) {
				var part = {
					range: n < 6 ? 5 : 10,
					target: n < 14 ? "" : " or around an ally within 60 ft that I can see, or around both by expending 2 WS uses",
					turn: n < 14 ? "my turn" : "turns",
					bearer: n < 14 ? "I" : "the bearer",
					subject: n < 14 ? "I" : "they",
				}
				var text = [
					"As a Bonus Action, I can expend 1 Wild Shape use to create a " + part.range + "-ft Emanation of ocean spray around me" + part.target + ". When manifested and as a Bonus Actions on " + part.turn + " thereafter, " + part.bearer + " can have a creature " + part.subject + " can see in the area make a Constitution save or take 1d6 Cold damage per my Wisdom modifier and, if it's Large or smaller, be pushed 15 ft away.",
					"This lasts for 10 " + (typePF ? "minutes" : "min") + " or until I dismiss it (no action), manifest it again, or I'm Incapacitated.",
				];
				return desc(text);
			}),
			spellcastingExtra: ["ray of frost", "fog cloud", "thunderwave", "gust of wind", "shatter", "lightning bolt", "water breathing", "control water", "ice storm", "conjure elemental", "hold monster"],
			action: [["bonus action", " (1 WS to create)"]],
			additional: levels.map(function (n) {
				var WSuses = n < 14 ? "1 WS use" : "1-2 WS uses";
				var emanation = n < 6 ? 5 : 10;
				return n < 3 ? "" : WSuses + "; Wis mod \xD7 d6 dmg; " + emanation + "-ft rad"
			}),
		},
		"subclassfeature6": {
			name: "Aquatic Affinity",
			source: [["PHB24", 87]],
			minlevel: 6,
			description: desc("I gain a Swim Speed equal to my Speed and Wrath of the Sea is now a 10-ft Emanation."),
			speed: { swim: { spd: "walk", end: "walk" } },
		},
		"subclassfeature10": {
			name: "Stormborn",
			source: [["PHB24", 87]],
			minlevel: 10,
			description: desc("While my Wrath of the Sea is active, it now also grants: ***Resistance*** to Cold, Lightning, and Thunder damage, and ***Flight***. A Fly Speed equal to my Speed."),
			dmgres: [
				["Cold",      "Cold (in WotS)"],
				["Lightning", "Lightn. (in WotS)"],
				["Thunder",   "Thunder (in WotS)"],
			],
		},
		"subclassfeature14": {
			name: "Oceanic Gift",
			source: [["PHB24", 88]],
			minlevel: 14,
			description: desc([
				"I can create Wrath of the Sea around an ally within 60 ft that I can see instead of myself, or around both my and the ally by expending 2 Wild Shape uses.",
				"It grants all benefits to the bearer, but always uses my spell save DC and my " + (typePF ? "Wisdom" : "Wis") + " modifier.",
			]),
		},
	},
}, true);
AddSubClass("druid", "stars", {
	regExpSearch: /^(?=.*druid)(?=.*\b(stars?|constellations?)\b).*$/i,
	subname: "Circle of the Stars",
	subnameShort: "Stars",
	source: [["PHB24", 88]],
	features: {
		"subclassfeature3": {
			name: "Star Map",
			source: [["PHB24", 88]],
			minlevel: 3,
			description: desc("I can use this Tiny object as my spellcasting focus. While holding it, I know *Guidance* and always have *Guiding Bolt* prepared, which I can cast my " + (typePF ? "Wisdom" : "Wis") + " modifier times per Long Rest without a spell slot. I can recreate it with a 1-hour ceremony during a Short or Long Rest."),
			additional: "Guiding Bolt",
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
			spellcastingBonus: [{
				name: "Star Map",
				spells: ["guidance"],
				selection: ["guidance"],
			}, {
				name: "Star Map",
				spells: ["guiding bolt"],
				selection: ["guiding bolt"],
				firstCol: "oncelr+markedbox",
			}],
		},
		"subclassfeature3.1": {
			name: "Starry Form",
			source: [["PHB24", 88]],
			minlevel: 3,
			description: desc([
				"As a Bonus Action, I can expend a WS use to take on a glowing form with the benefits of a constellation (3rd page). I shed Bright Light in " + (typePF ? "10-ft radius" : "10 ft") + " and Dim Light for an additional 10 ft.",
				"This lasts for 10 minutes or until I dismiss it (no action), use it again, or I'm Incapacitated.",
			]),
			action: [["bonus action", " (1 WS)"]],
			additional: "1 Wild Shape use",
			weaponOptions: [{
				regExpSearch: /^(?=.*luminous)(?=.*arrow).*$/i,
				name: "Luminous Arrow",
				source: [["PHB24", 89]],
				ability: 5,
				type: "Spell",
				damage: [1, 8, "radiant"],
				range: "60 ft",
				description: "Use as a Bonus Action",
				abilitytodamage: true,
				useSpellMod: "druid",
				selectNow: true,
				isLuminousArrow: true,
			}],
			extraname: "Starry Form",
			"archer constellation": {
				name: "Archer Constellation",
				source: [["PHB24", 89]],
				description: levels.map(function (n) {
					return desc("As a Bonus Action, including the one to take this Starry Form, I can make a ranged spell attack to hurl a luminous arrow 60 ft that deals " + (n < 10 ? 1 : 2) + "d8 + Wisdom modifier Radiant damage.");
				}),
				additional: levels.map(function (n) {
					return n < 3 ? "" : (n < 10 ? 1 : 2) + "d8 damage";
				}),
				action: [["bonus action", "Archer (Luminous Arrow)"]],
			},
			"chalice constellation": {
				name: "Chalice Constellation",
				source: [["PHB24", 89]],
				description: levels.map(function (n) {
					return desc("Whenever I cast a healing spell using a spell slot, I can also heal myself or another within 30 ft for " + (n < 10 ? 1 : 2) + "d8 + Wisdom modifier HP.");
				}),
				additional: levels.map(function (n) {
					return n < 3 ? "" : (n < 10 ? 1 : 2) + "d8 healing";
				}),
			},
			"dragon constellation": {
				name: "Dragon Constellation",
				source: [["PHB24", 89]],
				description: levels.map(function (n) {
					var text = [
						"When I make an Intelligence or Wisdom check, or make a Con save to maintain Concentration,",
						"I can treat a roll of 9 or lower on the d20 as a 10.",
					];
					if (n >= 10) text[1] += " I also gain 20 ft Fly Speed and can hover.";
					return desc(text);
				}),
				additional: levels.map(function (n) {
					return n < 10 ? "" : "gain Fly Speed";
				}),
			},
			autoSelectExtrachoices: [{
				extrachoice: "archer constellation",
			}, {
				extrachoice: "chalice constellation",
			}, {
				extrachoice: "dragon constellation",
			}],
		},
		"subclassfeature6": {
			name: "Cosmic Omen",
			source: [["PHB24", 89]],
			minlevel: 6,
			description: desc([
				"When I finish a Long Rest, I roll a die to determine which omen I can use until my next LR.",
				"As a Reaction when I see a creature within 30 ft about to make a D20 test, I can use it to:",
				"**Weal (even)**. Add 1d6 to the total. **Woe (odd)**. Subtract 1d6 from the total.",
			]),
			action: [["reaction", ""]],
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
		},
		"subclassfeature10": {
			name: "Twinkling Constellations",
			source: [["PHB24", 89]],
			minlevel: 10,
			description: " [improves constellations, see 3rd page]" + desc("While in my Starry Form, I can change the constellation at the start of each of my turns."),
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea.isLuminousArrow && fields.Damage_Die.indexOf("1d8") !== -1) {
							fields.Damage_Die = fields.Damage_Die.replace("1d8", "2d8");
						}
					},
					"",
				],
			},
		},
		"subclassfeature14": {
			name: "Full of Stars",
			source: [["PHB24", 89]],
			minlevel: 14,
			description: desc("While in my Starry Form, I have Resistance to Bludgeoning, Piercing, and Slashing damage."),
			dmgres: [
				["Bludgeoning", "Bludgeon. (in SF)"],
				["Piercing",    "Piercing (in SF)"],
				["Slashing",    "Slashing (in SF)"],
			],
		},
	},
}, true);

// Fighter Subclasses
AddSubClass("fighter", "battle master", {
	regExpSearch: /^(?=.*(war|fighter|battle|martial))(?=.*master).*$/i,
	subname: "Battle Master",
	fullname: "Battle Master",
	source: [["PHB24", 93]],
	abilitySave: 1,
	abilitySaveAlt: 2,
	features: {
		"subclassfeature3": { // includes the level 10 and 18 Improved/Ultimate Combat Superiority features
			name: "Combat Superiority",
			source: [["PHB24", 93]],
			minlevel: 3,
			description: desc("I gain a number of Superiority Dice (SD) that I can use to fuel special Maneuvers."),
			additional: levels.map(function (n) {
				if (n < 3) return "";
				return "d" + (n < 10 ? 8 : n < 18 ? 10 : 12);
			}),
			limfeaname: "Superiority Dice",
			usages: levels.map(function (n) {
				return n < 3 ? 0 : n < 7 ? 4 : n < 15 ? 5 : 6;
			}),
			recovery: "Short Rest",
		},
		"subclassfeature3.1": {
			name: "Maneuvers",
			source: [["PHB24", 93]],
			minlevel: 3,
			description: desc([
				"I can expend one Superiority Die to do a Maneuver I know, but only one per attack.",
				"The save DC for my Maneuvers is 8 + PB + Strength or Dexterity modifier (my choice).",
			]),
			additional: levels.map(function (n) {
				return n < 3 ? "" : (n < 7 ? 3 : n < 10 ? 5 : n < 15 ? 7 : 9) + " known";
			}),
			extraTimes: levels.map(function (n) {
				return n < 3 ? 0 : n < 7 ? 3 : n < 10 ? 5 : n < 15 ? 7 : 9;
			}),
			extraname: "Maneuver Options",
			extrachoices: ["Ambush", "Bait and Switch", "Commander's Strike", "Commanding Presence", "Disarming Attack", "Distracting Strike", "Evasive Footwork", "Feinting Attack", "Goading Attack", "Lunging Attack", "Maneuvering Attack", "Menacing Attack", "Parry", "Precision Attack", "Pushing Attack", "Rally", "Riposte", "Sweeping Attack", "Tactical Assessment", "Trip Attack"],
			"ambush": {
				name: "Ambush",
				extraname: "Maneuver",
				source: [["PHB24", 94]],
				description: desc("When I roll for Initiative or Dex (Stealth), I can expend and add 1 SD unless I'm Incapacitated."),
				additional: "add SD to Stealth or Initiative",
			},
			"bait and switch": {
				name: "Bait and Switch",
				extraname: "Maneuver",
				source: [["PHB24", 94]],
				description: desc([
					"On my turn, I can expend 1 SD to switch places with a willing, not-Incapacitated creature within 5 ft, if I spend at least 5 ft of movement. This doesn't provoke Opportunity Attacks.",
					"The other creature or I (my choice) can add the SD to AC until the start of my next turn.",
				]),
				additional: "add SD to my/ally's AC",
			},
			"commander's strike": {
				name: "Commander's Strike",
				extraname: "Maneuver",
				source: [["PHB24", 94]],
				description: desc("When I take the Attack action on my turn, I can forgo one attack to direct a willing creature I can see or hear to strike. I expend 1 SD and that creature can immediately use its Reaction to make one attack with a weapon or Unarmed Strike, adding the SD to the attack's damage."),
				additional: "ally adds SD to damage",
			},
			"commanding presence": {
				name: "Commanding Presence",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I make an Intimidation, Performance, or Persuasion check, I can expend and add 1 SD."),
				additional: "add SD to Charisma skill check",
			},
			"disarming attack": {
				name: "Disarming Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with an attack, I can expend and add 1 SD to the damage. The target must make a Strength save or drop one object of my choice that it's holding in its space."),
				additional: "add SD to damage",
			},
			"distracting strike": {
				name: "Distracting Strike",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with an attack, I can expend and add 1 SD to the damage. The next attack vs the target by another than me has Advantage, if made before my next turn starts."),
				additional: "add SD to damage",
			},
			"evasive footwork": {
				name: "Evasive Footwork",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc([
					"As a Bonus Action, I can expend 1 SD to take the Disengage action.",
					"I add the Superiority Die to my AC until the start of my next turn.",
				]),
				additional: "add SD to AC",
				action: [["bonus action", ""]],
			},
			"feinting attack": {
				name: "Feinting Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("As a Bonus Action, I can expend 1 SD to gain Advantage on my next attack this turn against a creature within 5 ft. If that attack hits, I add the Superiority Die to its damage."),
				additional: "add SD to damage",
				action: [["bonus action", ""]],
			},
			"goading attack": {
				name: "Goading Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with an attack, I can expend and add 1 SD to the damage. The target must make a Wis save or have Disadvantage on attacks not vs me until my next turn ends."),
				additional: "add SD to damage",
			},
			"lunging attack": {
				name: "Lunging Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("As a Bonus Action, I can expend 1 SD to take the Dash action. If I move 5 ft in a straight line before hitting a melee attack in the same turn's Attack action, I add the SD to the damage."),
				additional: "add SD to melee damage",
				action: [["bonus action", ""]],
			},
			"maneuvering attack": {
				name: "Maneuvering Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc([
					"When I hit a creature with an attack, I can expend and add 1 SD to the damage.",
					"A willing creature of my choice who can see or hear me can then use its Reaction to move up to half its Speed without provoking an Opportunity Attack from the target of my attack.",
				]),
				additional: "add SD to damage",
			},
			"menacing attack": {
				name: "Menacing Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with an attack, I can expend and add 1 SD to the damage. The target must make a Wisdom save or have the Frightened condition until the end of my next turn."),
				additional: "add SD to damage",
			},
			"parry": {
				name: "Parry",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("As a Reaction when I take damage from a melee attack, I can expend and roll 1 SD to reduce the damage by it plus my Strength or Dexterity modifier (my choice)."),
				additional: "reduce damage taken by SD + Str/Dex mod",
				action: [["reaction", ""]],
			},
			"precision attack": {
				name: "Precision Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I miss an attack, I can expend and add 1 SD to the roll, potentially causing it to hit."),
				additional: "add SD to attack roll",
			},
			"pushing attack": {
				name: "Pushing Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with a weapon or Unarmed Strike, I can expend and add 1 SD to the damage. If Large or smaller, it must make a Str save or be pushed up to 15 ft back from me."),
				additional: "add SD to damage",
			},
			"rally": {
				name: "Rally",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("As a Bonus Action, I can expend 1 SD to grant an ally within 30 ft who can see or hear me Temporary Hit Points equal to the SD roll plus half my Fighter level."),
				additional: levels.map(function (n) {
					return "ally gains SD + " + Math.floor(n / 2) + " Temp HP";
				}),
				action: [["bonus action", ""]],
			},
			"riposte": {
				name: "Riposte",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("As a Reaction when a creature misses me with a melee attack, I can expend 1 SD to make a melee attack with a weapon or Unarmed Strike against it, adding the SD to the damage."),
				additional: "add SD to melee damage",
				action: [["reaction", ""]],
			},
			"sweeping attack": {
				name: "Sweeping Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with a melee weapon or Unarmed Strike, I can expend 1 SD to damage another creature within reach and within 5 ft of the first. If the original attack roll would hit the second creature, it takes 1 SD damage of the same type as the original attack."),
				additional: "deal SD damage",
			},
			"tactical assessment": {
				name: "Tactical Assessment",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I make a History, Investigation, or Insight check, I can expend and add 1 SD to it."),
				additional: "add SD to certain skill checks",
			},
			"trip attack": {
				name: "Trip Attack",
				extraname: "Maneuver",
				source: [["PHB24", 95]],
				description: desc("When I hit a creature with a weapon or Unarmed Strike, I can expend and add 1 SD to the damage. If the target is Large or smaller, it must make a Strength save or be knocked Prone."),
				additional: "add SD to damage",
			},
		},
		"subclassfeature3.2": function () {
			var a = {
				name: "Student of War",
				source: [["PHB24", 94]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc("I gain proficiency with one type of Artisan's Tools and in one skill from the Fighter list. Use the \"Choose Feature\" button to select a skill."),
				toolProfs: [["An Artisan's Tools", 1]],
				choices: ["Acrobatics", "Animal Handling", "Athletics", "History", "Insight", "Intimidation", "Persuasion", "Perception", "Survival"],
			};
			for (var i = 0; i < a.choices.length; i++) {
				var attr = a.choices[i].toLowerCase();
				var skill = a.choices[i];
				a[attr] = {
					name: "Student of War: " + skill,
					description: desc("I gain proficiency with one type of Artisan's Tools of my choice and " + skill + "."),
					skills: [skill],
					prereqeval: function (v) {
						return v.skillProfsLC.indexOf(v.choice) === -1 ? true : "markButDisable";
					},
				};
			}
			return a;
		}(),
		"subclassfeature7": {
			name: "Know Your Enemy",
			source: [["PHB24", 94]],
			minlevel: 7,
			description: desc("As a Bonus Action, I can learn the Immunities, Resistances, and Vulnerabilities of a creature I can see within 30 ft. I can expend a Superiority Die to restore use of this feature."),
			action: [["bonus action", ""]],
			usages: 1,
			recovery: "Long Rest",
			altResource: "1 SD",
		},
		"subclassfeature15": {
			name: "Relentless",
			source: [["PHB24", 94]],
			minlevel: 15,
			description: desc("Once per turn when I do a Maneuver, I can use a d8 instead of expending a Superiority Die."),
		},
	},
}, true);
var PHB_EldritchKnight = {
	cantrips: levels.map(function (n) {
		return n < 3 ? 0 : n < 10 ? 2 : 3;
	}),
	spells: [0, 0, 3, 4, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 11, 11, 12, 13],
};
AddSubClass("fighter", "eldritch knight", {
	regExpSearch:
		/^(?!.*(exalted|sacred|holy|divine|nature|natural|purple.*dragon|green|arcane archer))(?=.*(knight|fighter|warrior|militant|warlord|phalanx|gladiator|trooper))(?=.*\b(eldritch|arcane|magic|mage|witch)\b).*$/i,
	subname: "Eldritch Knight",
	fullname: "Eldritch Knight",
	source: [["PHB24", 96]],
	abilitySave: 4,
	spellcastingFactor: 3,
	spellcastingList: {
		class: "wizard",
		level: [0, 4],
	},
	spellcastingKnown: {
		cantrips: PHB_EldritchKnight.cantrips,
		spells: PHB_EldritchKnight.spells,
	},
	features: {
		"subclassfeature3": {
			name: "Spellcasting",
			source: [["PHB24", 97]],
			minlevel: 3,
			description: desc(
				"I can cast Wizard cantrips/spells I know, using Intelligence as spellcasting ability. I can use Arcane Focus as Spellcasting Focus for them. I can swap 1 spell when I gain a Fighter level."
			),
			additional: levels.map(function (n, i) {
				return n < 3 ? "" : PHB_EldritchKnight.cantrips[i] + " cantrips \x26 " + PHB_EldritchKnight.spells[i] + " spells known";
			}),
		},
		"subclassfeature3.1": {
			name: "War Bond",
			source: [["PHB24", 98]],
			minlevel: 3,
			description: desc([
				"I can bond with up to two weapons by spending a Short Rest with each.",
				"The bond fails if another Fighter is bonded or someone else is attuned to the weapon.",
				"I can't be disarmed of a bonded weapon and I can summon one as a Bonus Action.",
			]),
			action: [["bonus action", " (summon)"]],
		},
		"subclassfeature7": {
			name: "War Magic",
			source: [["PHB24", 98]],
			minlevel: 7,
			description: desc("When I take the Attack action, I can replace one of the attacks with casting one of my Wizard cantrips that has a casting time of one action."),
		},
		"subclassfeature10": {
			name: "Eldritch Strike",
			source: [["PHB24", 98]],
			minlevel: 10,
			description: desc("A creature hit by my weapon attack has Disadvantage on the next save it makes against a spell that I cast before the end of my next turn."),
		},
		"subclassfeature15": {
			name: "Arcane Charge",
			source: [["PHB24", 98]],
			minlevel: 15,
			description: desc([
				"When I use Action Surge, I can also teleport up to 30 ft to an empty space I can see.",
				"I can do so before or after the extra action.",
			]),
		},
		"action surge": Object.assign({}, ClassList.fighter.features["action surge"], {
			additional: levels.map(function (n) {
				return n < 15 ? "" : "30 ft teleport";
			}),
		}),
		"subclassfeature18": {
			name: "Improved War Magic",
			source: [["PHB24", 98]],
			minlevel: 18,
			description: desc("When I take the Attack action, I can replace two of the attacks with casting one of my level 1 or level 2 Wizard spells that has a casting time of one action."),
		},
	},
}, true);
var PHB_PsiDSize = levels.map(function (n) {
	return n < 5 ? 6 : n < 11 ? 8 : n < 17 ? 10 : 12;
});
AddSubClass("fighter", "psi warrior", {
	regExpSearch: /^(?=.*\bpsi(onic)?s?\b)(?=.*warrior).*$/i,
	subname: "Psi Warrior",
	fullname: "Psi Warrior",
	source: [["PHB24", 98]],
	abilitySave: 4,
	features: {
		"subclassfeature3": {
			name: "Psionic Energy Dice",
			source: [["PHB24", 98]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = "";
				if (n < 15) {
					txt = desc([
						"I gain a pool of Psionic Energy Dice (PsiD) that fuel my Psi Warrior abilities.",
						"I regain one expended PsiD on a Short Rest and regain all PsiD after a Long Rest.",
					]);
				} else if (n < 18) {
					txt = desc("I regain one expended Psionic Energy Die (PsiD) on a Short Rest, and all after a Long Rest.");
				}
				return txt;
			}),
			additional: "regain 1/SR",
			usages: levels.map(function (n, i) {
				if (n < 3) return "";
				var diceNumber =  n < 5 ? 4 : n < 9 ? 6 : n < 13 ? 8 : n < 17 ? 10 : 12;
				return diceNumber + "d" + PHB_PsiDSize[i] + " per ";
			}),
			recovery: "Long Rest",
		},
		"subclassfeature3.1": {
			name: "Protective Field",
			source: [["PHB24", 98]],
			minlevel: 3,
			description: levels.map(function (n, i) {
				return desc("As a Reaction when I or a creature that I can see within 30 ft takes damage, I can expend 1 Psionic Energy Die to reduce the damage by 1d" + PHB_PsiDSize[i] + " (PsiD) + my Intelligence modifier.");
			}),
			action: [["reaction", ""]],
			additional: "1 PsiD",
		},
		"subclassfeature3.2": {
			name: "Psionic Strike",
			source: [["PHB24", 98]],
			minlevel: 3,
			description: levels.map(function (n, i) {
				var txt = "";
				if (n < 7) {
					txt = "Once per turn when I damage a target within 30 ft with a weapon attack, I can expend 1 Psionic Energy Die to deal it Force damage equal to 1d" + PHB_PsiDSize[i] + " (PsiD) + my Intelligence modifier.";
				} else {
					txt = "Once per turn when I damage a target within 30 ft with a weapon attack, I can expend 1 PsiD to deal it 1d" + PHB_PsiDSize[i] + " (PsiD) + " + (typePF ? "Intelligence" : "Int") + " modifier Force damage. I can then also have it make a " + (typePF ? "Strength" : "Str") + " save (DC 8 + PB + Int mod) or be knocked Prone or transported 10 ft horizontally.";
				}
				return desc(txt);
			}),
			additional: "1 PsiD",
		},
		"subclassfeature3.3": {
			name: "Telekinetic Movement",
			source: [["PHB24", 98]],
			minlevel: 3,
			description: desc(
				"As a Magic action, I can choose a \u2264Large object or one willing creature that I can see within 30 ft and teleport it up to 30 ft to an empty space that I can see. If it's a Tiny object, I can teleport it to or from my hand. I can expend a " + (typePF ? "Psionic Energy Die" : "PsiD") + " to restore use of this feature."
			),
			action: [["action", ""]],
			usages: 1,
			recovery: "Short Rest",
			altResource: "PsiD",
		},
		"subclassfeature7": {
			name: "Telekinetic Thrust",
			source: [["PHB24", 99]],
			minlevel: 7,
			description: levels.map(function (n) {
				return n < 18 ? " [improves Psionic Strike]" : undefined;
			}),
		},
		"subclassfeature7.1": {
			name: "Psi-Powered Leap",
			source: [["PHB24", 99]],
			minlevel: 7,
			description: desc(
				"As a Bonus Action, I can gain a Fly Speed equal to twice my Speed until the end of the turn." + (typePF ? "\n" : " ") + "I can expend a Psionic Energy Die to restore use of this feature."
			),
			action: [["bonus action", ""]],
			usages: 1,
			recovery: "Short Rest",
			altResource: "PsiD",
		},
		"subclassfeature10": {
			name: "Guarded Mind",
			source: [["PHB24", 99]],
			minlevel: 10,
			description: desc(
				"If I start my turn being Charmed or Frightened, I can expend 1 PsiD (no action) to end every effect on myself giving me those conditions. I gain Resistance to Psychic damage."
			),
			additional: "1 PsiD",
			dmgres: ["Psychic"],
		},
		"tactical shift": Object.assign({}, ClassList.fighter.features["tactical shift"], {
			description: levels.map(function (n) {
				return n < 15 ? ClassList.fighter.features["tactical shift"].description : undefined;
			}),
		}),
		"subclassfeature15": {
			name: "Bulwark of Force",
			source: [["PHB24", 99]],
			minlevel: 15,
			description: desc(
				"As a Bonus Action, I can choose Int mod of creatures within 30 ft, including myself, to have Half Cover for 1 min or until I'm Incapacitated. I can expend a PsiD to restore use of this" + (typePF ? " feature." : ".")
			),
			action: [["bonus action", ""]],
			usages: 1,
			recovery: "Long Rest",
			altResource: "PsiD",
		},
		"subclassfeature18": {
			name: "Telekinetic Master",
			source: [["PHB24", 99]],
			minlevel: 18,
			description: desc(
				"I always have Telekinesis prepared. I can cast it without using a spell slot or components, with Intelligence as spellcasting ability. As a Bonus Action on my turns while Concentrating on this, I can make one attack with a weapon. I can expend a PsiD to restore use of this" + (typePF ? " feature." : ".")
			),
			spellcastingBonus: [{
				name: "Telekinetic Master",
				spells: ["telekinesis"],
				selection: ["telekinesis"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				telekinesis: {
					components: "",
					changes: "My Telekinetic Master feature allows me to cast *Telekinesis* without requiring components or expending a spell slot once per Long Rest or by expending a Psionic Energy Die.",
				},
			},
			action: [["bonus action", "Weapon attack if conc on Telekinesis"]],
			usages: 1,
			recovery: "Long Rest",
			altResource: "PsiD",
		},
	},
}, true);

// Monk Subclasses
var PHB_WarriorMercy = {
	handOfHarm: {
		description: desc("Once per turn when I damage a creature with an Unarmed Strike, I can expend 1 Focus Point to deal it extra Necrotic damage equal to a Martial Arts die + my Wisdom modifier."),
		description6: desc("Once per turn when I damage a creature with an Unarmed Strike, I can " + (typePF ? "expend" : "use") + " 1 FP to deal it Martial Arts die + Wis mod Necrotic damage and make it Poisoned until my next turn ends."),
		additional: levels.map(function (n) {
			var die = n < 5 ? 6 : n < 11 ? 8 : n < 17 ? 10 : 12;
			return "1 Focus Point; 1d" + die + " + Wis mod Necrotic" + (typePF ? "" : " dmg");
		}),
	},
	handOfHealing: {
		description: desc("As a Magic action, I can expend 1 Focus Point to heal a creature I touch for Martial Arts die + my Wisdom modifier Hit Points. When I use Flurry of Blows, I can replace one of its Unarmed Strikes with a use of this feature without expending a Focus Point for the healing."),
		description6: desc([
			"As a Magic action, I can use 1 FP to heal a creature I touch for Martial Arts die + Wis mod HP and cure it of one of the following: Blinded, Deafened, Paralyzed, Poisoned, or Stunned.",
			"When I use Flurry of Blows, I can swap one Unarmed Strike for this without using more FP.",
		]),
		additional: levels.map(function (n) {
			var die = n < 5 ? 6 : n < 11 ? 8 : n < 17 ? 10 : 12;
			return "1 Focus Point; 1d" + die + " + Wis mod HP";
		}),
	},
};
AddSubClass("monk", "mercy", {
	regExpSearch: /^(?=.*mercy)((?=.*(monk|monastic))|(((?=.*martial)(?=.*(artist|arts)))|((?=.*spiritual)(?=.*warrior)))).*$/i,
	subname: "Warrior of Mercy",
	subnameShort: "Mercy",
	source: [["PHB24", 104]],
	features: {
		"subclassfeature3": { // includes Physician's Touch; moves to third page from level 15 onwards
			name: "Hand of Harm",
			minlevel: 3,
			source: [["PHB24", 104]],
			description: levels.map(function (n, idx) {
				return n < 6 ? PHB_WarriorMercy.handOfHarm.description :
					n < 15 ? PHB_WarriorMercy.handOfHarm.description6 : undefined;
			}),
			autoSelectExtrachoices: [{
				extrachoice: "hand of harm",
				minlevel: 15,
			}],
			"hand of harm": {
				name: "Hand of Harm",
				extraname: "Mercy 3",
				source: [["PHB24", 104]],
				description: PHB_WarriorMercy.handOfHarm.description6,
				additional: PHB_WarriorMercy.handOfHarm.additional,
			},
		},
		"subclassfeature3.1": { // includes Physician's Touch; moves to third page from level 15 onwards
			name: "Hand of Healing",
			minlevel: 3,
			source: [["PHB24", 104]],
			description: levels.map(function (n, idx) {
				return n < 6 ? PHB_WarriorMercy.handOfHealing.description :
					n < 15 ? PHB_WarriorMercy.handOfHealing.description6 : undefined;
			}),
			action: [["action", " (1 FP)"]],
			autoSelectExtrachoices: [{
				extrachoice: "hand of healing",
				minlevel: 15,
			}],
			"hand of healing": {
				name: "Hand of Healing",
				extraname: "Mercy 3",
				source: [["PHB24", 104]],
				description: PHB_WarriorMercy.handOfHealing.description6,
				additional: PHB_WarriorMercy.handOfHealing.additional,
			},
		},
		"subclassfeature3.2": {
			name: "Hand of Harm \x26 Hand of Healing",
			source: [["PHB24", 104]],
			minlevel: 3,
			description: levels.map(function (n) {
				return n < 15 ? undefined : " [see third page]";
			}),
		},
		"subclassfeature3.3": {
			name: "Implements of Mercy",
			source: [["PHB24", 104]],
			minlevel: 3,
			description: " [Insight, Medicine, and Herbalism Kit prof]",
			skills: ["Insight", "Medicine"],
			toolProfs: ["Herbalism Kit"],
		},
		"subclassfeature6": {
			name: "Physician's Touch",
			source: [["PHB24", 104]],
			minlevel: 6,
			autoSelectExtrachoices: [{ extrachoice: "physician's touch" }],
			"physician's touch": {
				name: "Physician's Touch",
				extraname: "Mercy 6",
				source: [["PHB24", 104]],
				description: " [improves Hand of Healing \x26 Hand of Harm]",
			},
		},
		"subclassfeature11": {
			name: "Flurry of Healing and Harm",
			source: [["PHB24", 104]],
			minlevel: 11,
			description: desc(
				"When I use Flurry of Blows, I can replace each of its Unarmed Strikes with a use of Hand of Healing, and I can use Hand of Harm when I deal damage with one of its Unarmed Strikes. I can still use Hand of Harm only once per turn. When I use this feature, I only need to expend a Focus Point for Flurry of Blows, not for Hand of Healing or Hand of Harm."
			),
			usages: typePF ? "Wis mod per " : "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
		},
		"subclassfeature17": {
			name: "Hand of Ultimate Mercy",
			source: [["PHB24", 105]],
			minlevel: 17,
			description: desc(
				"As a Magic action, I can touch a creature that died within the past 24 hours and expend 5 Focus Points. The creature then returns to life with 4d10 + my Wisdom modifier Hit Points and is cured of all of the following: Blinded, Deafened, Paralyzed, Poisoned, and Stunned."
			),
			usages: 1,
			recovery: "Long Rest",
			additional: "5 FP",
			action: [["action", " (5 FP)"]],
		},
	},
}, true);
AddSubClass("monk", "shadow", {
	regExpSearch: /^(?=.*shadow)((?=.*(monk|monastic))|(((?=.*martial)(?=.*(artist|arts)))|((?=.*spiritual)(?=.*warrior)))).*$/i,
	subname: "Warrior of Shadow",
	subnameShort: "Shadow",
	source: [["PHB24", 105]],
	features: {
		"subclassfeature3": {
			name: "Shadow Arts",
			source: [["PHB24", 105]],
			minlevel: 3,
			description: desc("I gain +60 ft Darkvision. I know the *Minor Illusion* cantrip, using Wis as spellcasting ability."),
			vision: [["Darkvision", "fixed 60"], ["Darkvision", "+60"]],
			spellFirstColTitle: "Ki",
			spellcastingBonus: [{
				name: "Shadow Arts",
				spells: ["minor illusion"],
				selection: ["minor illusion"],
				firstCol: "atwill",
			}, {
				name: "Shadow Arts",
				spells: ["darkness"],
				selection: ["darkness"],
				firstCol: 1,
			}],
			spellChanges: {
				"darkness": {
					components: "",
					compMaterial: "",
					description: "15-ft rad darkness; blocks other's vision/nonmagical light; dispels magical light SL \u22642; my SoT move it",
					descriptionMetric: "4,5m rad darkness; blocks other's vision/nonmagical light; dispels magical light SL \u22642; my SoT move it",
					changes: "With the Shadow Arts feature I can cast *Darkness* without spell components, can see through it, and can move it to a space within 60 ft of me at the start of each of my turns.",
				},
			},
			"shadow arts: darkness": {
				name: "Shadow Arts: Darkness",
				extraname: "Shadow 3",
				source: [["PHB24", 105]],
				description: desc("I can expend 1 Focus Point to cast *Darkness* without spell components. When I do so, I can see within its area and I can move it to a space within 60 ft at the start of each of my turns."),
				additional: "1 Focus Point",
			},
			autoSelectExtrachoices: [{ extrachoice: "shadow arts: darkness" }],
		},
		"subclassfeature6": {
			name: "Shadow Step",
			source: [["PHB24", 105]],
			minlevel: 6,
			description: desc("As a Bonus Action while in Dim Light or Darkness, I can teleport up to 60 ft to an empty " + (typePF ? "space" : "spot") + " I can see in Dim Light or Darkness. I then gain Adv" + (typePF ? "antage" : "") + " on my next melee attack this turn."),
			action: [["bonus action", ""]],
		},
		"subclassfeature11": {
			name: "Improved Shadow Step",
			source: [["PHB24", 105]],
			minlevel: 11,
			"improved shadow step": {
				name: "Improved Shadow Step",
				extraname: "Shadow 11",
				source: [["PHB24", 105]],
				description: desc("When I use Shadow Step, I can expend 1 Focus Point to remove the need to start and end in Dim Light or Darkness, and I can make an Unarmed Strike immediately after I teleport."),
				additional: "1 Focus Point",
			},
			autoSelectExtrachoices: [{ extrachoice: "improved shadow step" }],
		},
		"subclassfeature17": {
			name: "Cloak of Shadows",
			source: [["PHB24", 105]],
			minlevel: 17,
			action: [["action", " (3 FP)"]],
			"cloak of shadows": {
				name: "Cloak of Shadows",
				extraname: "Shadow 17",
				source: [["PHB24", 105]],
				description: desc([
					"As a Magic action while in Dim Light or Darkness, I can expend 3 Focus Points to shroud myself in shadows for 1 min, until I'm Incapacitated, or I end my turn in Bright Light.",
					"While shrouded, I'm Invisible, using Flurry of Blows requires no Focus Points, and I can move through occupied spaces as if they were Difficult Terrain, but can't end my turn in one.",
				]),
				additional: "3 Focus Points",
			},
			autoSelectExtrachoices: [{ extrachoice: "cloak of shadows" }],
		},
	},
}, true);
var PHB_WarriorOfTheElements = {
	elementalBurst: {
		description: desc("As a Magic action, I can " + (typePF ? "expend" : "use") + " 2 Focus Points to create a 20-ft-radius Sphere within 120 ft that deals three Martial Art dice damage (\u2605) to all within. Each can Dex save for half damage."),
		descriptionCF: desc("As a Magic action, I can use 2 Focus Points to create a 20-ft-radius Sphere within 120 ft that deals 3 Martial Art dice damage (\u2605) to all within. Each can Dex save for half damage."),
		additional: levels.map(function (n) {
			var die = n < 5 ? 6 : n < 11 ? 8 : n < 17 ? 10 : 12;
			return "2 Focus Points; 3d" + die + " damage";
		}),
	},
};
AddSubClass("monk", "elements", {
	regExpSearch: /^(?=.*(elements|elemental))((?=.*(monk|monastic))|(((?=.*martial)(?=.*(artist|arts)))|((?=.*spiritual)(?=.*warrior)))).*$/i,
	subname: "Warrior of the Elements",
	subnameShort: "Elements",
	source: [["PHB24", 106]],
	features: {
		"subclassfeature3": { // includes Stride of the Elements and Elemental Epitome
			name: "Elemental Attunement",
			source: [["PHB24", 106]],
			minlevel: 3,
			description: levels.map(function (n) {
				var text = [
					typePF ? "As my turn starts, I can expend 1 FP to gain these benefits for 10 min or until I'm Incapacitated." :
						"As my turn starts, I can use 1 FP to gain these benefits for 10 min or till I'm Incapacitated.",
					"***Reach***. When I make an Unarmed Strike, my reach increases by 10 ft.",
					"***Elemental Strikes***. I can change the damage type (\u2605) of my Unarmed Strike. If I do and deal damage, I can have the target make a Str save or move it " + (typePF ? "up to " : "\u2264") + "10 ft toward or away from me.",
					"(\u2605) This can be my choice of Acid, Cold, Fire, Lightning, or Thunder.",
				];
				if (n >= 11) { // Stride of the Elements
					text.splice(text.length - 1, 0, "***Stride of the Elements***. I gain a Fly Speed and a Swim Speed equal to my Speed.");
				}
				if (n >= 17) { // Elemental Epitome
					var die = n < 5 ? 6 : n < 11 ? 8 : n < 17 ? 10 : 12;
					text.splice(text.length - 1,
						1,
						"***Damage Resistance***. I gain a Resistance (\u2605). I can change its type at the start of my turns.",
						"***Destructive Stride***. On a turn that I use Step of the Wind, I have +20 ft Speed and I can deal 1d" + die + " (MA die) damage (\u2605) to each creature of my choice that I come within 5 ft of.",
						"***Empowered Strikes***. I can add 1d" + die + " (MA die) " + (typePF ? "damage" : "dmg") + " to one Unarmed Strike hit on my turn.",
						"(\u2605) My choice of Acid, Cold, Fire, Lightning, or Thunder. (MA die) Martial Arts die."
					);
				}
				return desc(text);
			}),
			additional: "1 Focus Point",
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*elemental)(?=.*strike).*$/i,
				name: "Elemental Strike",
				source: [["PHB24", 106]],
				damage: [1, "", "Elemental (\u2605)"],
				description: "+10 ft reach; Str save or moved 10 ft toward/away",
				selectNow: true,
				isElementalStrike: true,
			}],
		},
		"subclassfeature3.1": {
			name: "Manipulate Elements",
			source: [["PHB24", 106]],
			minlevel: 3,
			description: levels.map(function (n) {
				return n < 15 ? desc("I know the *Elementalism* cantrip. Wisdom is my spellcasting ability for it.") : " [know *Elementalism*, using Wisdom]";
			}),
			spellcastingBonus: [{
				name: "Manipulate Elements",
				spells: ["elementalism"],
				selection: ["elementalism"],
				firstCol: "atwill",
			}],
		},
		"subclassfeature6": { // moves to third page from level 17 onwards
			name: "Elemental Burst",
			source: [["PHB24", 106]],
			minlevel: 6,
			description: levels.map(function (n) {
				var obj = PHB_WarriorOfTheElements.elementalBurst;
				var text = typePF ? obj.description : obj.descriptionCF;
				return n < 17 ? text : undefined;
			}),
			additional: PHB_WarriorOfTheElements.elementalBurst.additional,
			action: [["action", " (2 FP)"]],
			weaponOptions: [{
				regExpSearch: /^(?=.*elemental)(?=.*burst).*$/i,
				name: "Elemental Burst",
				source: [["PHB24", 106]],
				ability: 5,
				type: "Magic",
				damage: [3, 8, "Elemental (\u2605)"],
				range: "120 ft",
				description: "2 FP; 20-ft radius Sphere; Dex save for half; (\u2605) Acid, Cold, Fire, Lightning, or Thunder",
				abilitytodamage: false,
				monkweapon: false,
				dc: true,
				selectNow: true,
				isAlwaysProf: true,
				isElementalBurst: true,
			}],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea.isElementalBurst && classes.known.monk) {
							var n = classes.known.monk.level;
							var die = n < 5 ? 6 : n < 11 ? 8 : n < 17 ? 10 : 12;
							fields.Damage_Die = "3d" + die;
						}
					},
					"",
					20,
				],
			},
			autoSelectExtrachoices: [{
				extrachoice: "elemental burst",
				minlevel: 17,
			}],
			"elemental burst": {
				name: "Elemental Burst",
				extraname: "Elements 6",
				source: [["PHB24", 106]],
				description: PHB_WarriorOfTheElements.elementalBurst.description,
				additional: PHB_WarriorOfTheElements.elementalBurst.additional,
			},
		},
		"subclassfeature11": { // only on third page, description included in Elemental Attunement
			name: "Stride of the Elements",
			source: [["PHB24", 106]],
			minlevel: 11,
			autoSelectExtrachoices: [{ extrachoice: "stride of the elements" }],
			"stride of the elements": {
				name: "Stride of the Elements",
				extraname: "Elements 11",
				source: [["PHB24", 106]],
				description: " [improves Elemental Attunement]",
			},
		},
		"subclassfeature17": { // only on third page, description included in Elemental Attunement
			name: "Elemental Epitome",
			source: [["PHB24", 106]],
			minlevel: 17,
			dmgres: ["Elemental (\u2605)"],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea.isElementalStrike && classes.known.monk && classes.known.monk.level >= 17) {
							fields.Description += "; 1/my turn +1d12 damage";
						}
					},
					"",
				],
			},
			autoSelectExtrachoices: [{ extrachoice: "elemental epitome" }],
			"elemental epitome": {
				name: "Elemental Epitome",
				extraname: "Elements 17",
				source: [["PHB24", 106]],
				description: " [improves Elemental Attunement]",
			},
		},
	},
}, true);

// Paladin Subclasses
AddSubClass("paladin", "glory", {
	regExpSearch: /^(?=.*glory)(((?=.*paladin)|((?=.*(exalted|sacred|holy|divine))(?=.*(knight|warrior|warlord|trooper))))).*$/i,
	subname: "Oath of Glory",
	subnameShort: "Glory",
	source: [["PHB24", 114]],
	features: {
		"weapon mastery": Object.assign({}, ClassList.paladin.features["weapon mastery"], typeA4 ? {} : {
			description: levels.map(function (n) {
				return n < 18 ? ClassList.paladin.features["weapon mastery"].description : " (change 2/LR)";
			}),
		}),
		"subclassfeature3": {
			name: "Inspiring Smite",
			source: [["PHB24", 114]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc("After I cast *Divine Smite*, I can expend 1 Channel Divinity to distribute 2d8 + " + n + " (Paladin level) Temporary Hit Points among creatures within 30 ft and myself however I like.");
			}),
			additional: levels.map(function (n) {
				return "1 Channel Divinity, 2d8+" + n + " Temp HP";
			}),
			spellcastingExtra: ["guiding bolt", "heroism", "enhance ability", "magic weapon", "haste", "protection from energy", "compulsion", "freedom of movement", "legend lore", "yolande's regal presence"],
			toNotesPage: [
				{
					name: "Tenets of the Oath of Glory", // needs to start with "Tenets of the Oath"
					origin: "",
					note: [
						"Paladins who take the Oath of Glory believe they and their companions are destined to achieve glory through deeds of heroism and share the following tenets.",
						" \u2022 Endeavor to be known by your deeds.",
						" \u2022 Face hardships with courage.",
						" \u2022 Inspire others to strive for glory.",
					],
				},
				GenericClassFeatures["paladin's oath"].toNotesPage,
			],
		},
		"subclassfeature3.1": {
			name: "Peerless Athlete",
			source: [["PHB24", 115]],
			minlevel: 3,
			description: desc(
				"As a Bonus Action, I can expend a Channel Divinity to get Advantage on my Athletics and Acrobatics checks and increase my Long and High jumps by 10 ft for 1 hour."
			),
			action: [["bonus action", " (Channel Divinity)"]],
			additional: "1 Channel Divinity",
		},
		"subclassfeature7": {
			name: "Aura of Alacrity",
			source: [["PHB24", 115]],
			minlevel: 7,
			description: " [+10 ft Speed]" +
				desc("Allies in my aura on their turn gain +10 ft Speed until the end of their next turn."),
			speed: { allModes: "+10" },
		},
		"subclassfeature15": {
			name: "Glorious Defense",
			source: [["PHB24", 115]],
			minlevel: 15,
			description: desc(
				"As a Reaction when an attack hits me or a creature " + (typePF ? "within" : "in") + " 10 ft, I can increase their AC by my Cha modifier vs that attack. If this causes it to miss, I can attack the attacker if " + (typePF ? "within my" : "in") + " reach."
			),
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "Long Rest",
			action: [["reaction", ""]],
		},
		"subclassfeature20": {
			name: "Living Legend",
			source: [["PHB24", 115]],
			minlevel: 20,
			description: desc([
				"As a Bonus Action, I can gain the following benefits for 10 minutes.",
				" \u2022 ***Charismatic***. I have advantage on all Charisma checks.",
				" \u2022 ***Saving Throw Reroll***. As a Reaction " + (typePF ? "when" : "if") + " I fail a save, I can reroll it but must use that roll.",
				" \u2022 ***Unerring Strike***. Once on each of my turns I can turn an attack that I missed into a hit.",
				"I can expend a level 5 spell slot (SS 5) to restore my use of this feature.",
			]),
			recovery: "Long Rest",
			usages: 1,
			altResource: "SS 5",
			action: [
				["bonus action", " (activate)"],
				["reaction", " (reroll save)"],
			],
		},
	},
}, true);
AddSubClass("paladin", "ancients", {
	regExpSearch: /^(?=.*(ancient|nature|natural|green|fey|horned))(((?=.*paladin)|((?=.*(exalted|sacred|holy|divine|green))(?=.*(knight|warrior|warlord|trooper))))).*$/i,
	subname: "Oath of the Ancients",
	subnameShort: "Ancients",
	source: [["PHB24", 115]],
	features: {
		"subclassfeature3": {
			name: "Nature's Wrath",
			source: [["PHB24", 115]],
			minlevel: 3,
			description: desc(
				"As a Magic action, I can use 1 CD to have all creatures of my choice that I can see " + (typePF ? "within" : "in") + " 15 ft make a Strength save or be Restrained for 1 min, repeating the save at the end of " + (typePF ? "their" : "its") + " turns."
			),
			additional: "1 Channel Divinity",
			action: [["action", " (Channel Divinity)"]],
			spellcastingExtra: ["ensnaring strike", "speak with animals", "misty step", "moonbeam", "plant growth", "protection from energy", "ice storm", "stoneskin", "commune with nature", "tree stride"],
			toNotesPage: [
				{
					name: "Tenets of the Oath of the Ancients", // needs to start with "Tenets of the Oath"
					origin: "",
					note: [
						"This oath binds Paladins to preserve life and light in the world with the following tenets.",
						" \u2022 Kindle the light of hope.",
						" \u2022 Shelter life.",
						" \u2022 Delight in art and laughter.",
					],
				},
				GenericClassFeatures["paladin's oath"].toNotesPage,
			],
		},
		"subclassfeature7": {
			name: "Aura of Warding",
			source: [["PHB24", 116]],
			minlevel: 7,
			description: desc(
				"While in my aura, my allies and I have Resistance to Necrotic, Psychic and Radiant damage."
			),
			dmgres: ["Necrotic", "Psychic", "Radiant"],
		},
		"subclassfeature15": {
			name: "Undying Sentinel",
			source: [["PHB24", 116]],
			minlevel: 15,
			description: levels.map(function (n) {
				return desc([
					"When I am reduced to 0 Hit Points and not killed, I can drop to 1 HP and regain " + (n * 3) + " HP.",
					"Additionally, I can't be aged magically and cease visibly aging.",
				]);
			}),
			usages: 1,
			recovery: "Long Rest",
			additional: levels.map(function (n) {
				return (n * 3 + 1) + " HP";
			}),
		},
		"subclassfeature20": {
			name: "Elder Champion",
			source: [["PHB24", 116]],
			minlevel: 20,
			description: desc([
				"As a Bonus Action, I can give my Aura of Protection these benefits for 1 minute.",
				" \u2022 ***Diminish Defiance***. Enemies in my aura have Disadv on saves vs my spells and CD options.",
				" \u2022 ***Regeneration***. At the start of each of my turns I regain 10 Hit Points.",
				" \u2022 ***Swift Spells***. I can cast spells with a casting time of an action " + (typePF ? "using" : "as") + " a Bonus Action instead.",
				"I can end it for free. I can expend a level 5 spell slot (SS 5) to restore use of this feature.",
			]),
			recovery: "Long Rest",
			usages: 1,
			altResource: "SS 5",
			action: [["bonus action", ""]],
		},
	},
}, true);
AddSubClass("paladin", "vengeance", {
	regExpSearch: /^(((?=.*(vengeance|wrath|justice))((?=.*paladin)|((?=.*(exalted|sacred|holy|divine))(?=.*(knight|warrior|warlord|trooper)))))|((?=.*dark)(?=.*knight))|(?=.*avenger)).*$/i,
	subname: "Oath of Vengeance",
	subnameShort: "Vengeance",
	source: [["PHB24", 116]],
	features: {
		"subclassfeature3": { // includes Soul of Vengeance
			name: "Vow of Enmity",
			source: [["PHB24", 117]],
			minlevel: 3,
			description: levels.map(function (n) {
				var text = [
					"When I take the Attack action, I can expend 1 CD to utter a vow against a creature I can see within 30 ft. I have Adv on attack rolls against it for 1 min or until I use this again.",
					"If the creature drops to 0 HP, I can move the vow to another within 30 ft (no action).",
				];
				if (n >= 15) text.splice(1, 0, "As a Reaction after it attacks, I can make a melee attack against it, if it's within range.");
				return desc(text);
			}),
			additional: "1 Channel Divinity",
			spellcastingExtra: ["bane", "hunter's mark", "hold person", "misty step", "haste", "protection from energy", "banishment", "dimension door", "hold monster", "scrying"],
			toNotesPage: [
				{
					name: "Tenets of the Oath of Vengeance", // needs to start with "Tenets of the Oath"
					origin: "",
					note: [
						"This oath binds Paladins to punish those who have committed grievously evil acts with the following tenets.",
						" \u2022 Show the wicked no mercy.",
						" \u2022 Fight injustice and its causes.",
						" \u2022 Aid those harmed by injustice.",
					],
				},
				GenericClassFeatures["paladin's oath"].toNotesPage,
			],
		},
		"subclassfeature7": {
			name: "Relentless Avenger",
			source: [["PHB24", 117]],
			minlevel: 7,
			description: desc(
				"When I hit a creature with an Opportunity Attack, I can reduce its Speed to 0 until the end of the turn. I can then move up to half my Speed without provoking Opportunity Attacks."
			),
		},
		"subclassfeature15": {
			name: "Soul of Vengeance",
			source: [["PHB24", 117]],
			minlevel: 15,
			description: " [adds Reaction to Vow of Enmity]",
			action: [["reaction", ""]],
		},
		"subclassfeature20": {
			name: "Avenging Angel",
			source: [["PHB24", 117]],
			minlevel: 20,
			description: desc([
				"As a Bonus Action, I can gain the following benefits for 10 min or until I end it (no action).",
				" \u2022 ***Flight***. Spectral wings give me 60 ft Fly Speed, and I can hover.",
				" \u2022 ***Frightful Aura***. When an enemy starts its turn in my aura they must make a Wis save or be Frightened for 1 min or until damaged. While Frightened, attack rolls have Adv vs them.",
				"I can expend a level 5 spell slot (SS 5) to restore my use of this feature.",
			]),
			recovery: "Long Rest",
			usages: 1,
			altResource: "SS 5",
			action: [["bonus action", ""]],
		},
	},
}, true);

// Ranger Subclasses
var PHB_BeastMaster = {
	baseCreature: {
		type: "Beast",
		alignment: "Neutral",
		ac: "13+oWis",
		hdLinked: ["ranger"],
		minlevelLinked: ["ranger"],
		passivePerception: 12,
		languages: "Understands the languages of its master but can't speak",
		challengeRating: "0",
		proficiencyBonus: 2,
		proficiencyBonusLinked: true,
		attacksAction: 1,
		addMod: [{
			type: "skill", field: "all", mod: "Prof",
			text: "The Primal Companion adds its Proficiency Bonus to all its ability checks and saving throws.",
		}, {
			type: "skill", field: "Init", mod: "Prof",
			text: "The Primal Companion adds its Proficiency Bonus to all its ability checks and saving throws.",
		}, {
			type: "save", field: "all", mod: "Prof",
			text: "The Primal Companion adds its Proficiency Bonus to all its ability checks and saving throws.",
		}],
		calcChanges: {
			hp: function (totalHD, HDobj, prefix) {
				if (!classes.known.ranger) return;
				var rngrLvl = classes.known.ranger.level;
				if (What(prefix + "Comp.Use.HD.Die") == 6) {
					var multiplier = { die: 4, text: "four" };
				} else {
					var multiplier = { die: 5, text: "five" };
				}
				var total = multiplier.die * rngrLvl;
				HDobj.alt.push(multiplier.die + total);
				HDobj.altStr.push([
					" = " + multiplier.die + " as a base",
					" + " + multiplier.die + " \xD7 " + rngrLvl + " from " + multiplier.text + " times my Ranger level (" + total + ")",
				].join("\n"));
			},
			setAltHp: true,
		},
		features: [{
			name: "Master",
			description: "The beast obeys the commands of its master and shares its Proficiency Bonus. It takes its turn during that of its master, on the same initiative count. It can move and take Reactions on its own, but only takes the Dodge action on its turn unless its master takes a Bonus Action to command it to take another action. Its master can also forgo one attack during their Attack action to command the beast to do a Beast's Strike. If its master is incapacitated, the beast can take any action, not just Dodge. The beast vanishes if its master dies.",
		}],
		traits: [{
			name: "Primal Rebirth",
			description: "Within an hour of the beast's death, its master can take a Magic action to touch it and expend a spell slot to have it return to life after " + (typePF ? "1 min with full HP." : "1 minute with all its HP."),
		}, {
			name: "Primal Bond",
			description: "The beast adds its Proficiency Bonus to all its ability checks and saving throws.",
		}, {
			name: "Exceptional Training",
			minlevel: 7,
			description: "(Beast Master 7). As a Bonus Action if commanded to do so, the beast can take the Dash, Disengage, Dodge, or Help action. Its attacks can deal Force damage" + (typePF ? " instead of their normal damage type." : "."),
			joinString: " ",
			eval: function (prefix, lvl) {
				var field = prefix + "Comp.Use.Attack.1.Damage Type";
				var currentVal = What(field);
				if (/force/i.test(currentVal)) return;
				var newVal = "Force/" + currentVal
					.replace(/(Bludg|Pierc|Slash)(eon)?ing/ig, "$1.")
					.replace("Bludg./Pierc.", "B/P");
				Value(field, newVal);
			},
			removeeval: function (prefix, lvl) {
				var field = prefix + "Comp.Use.Attack.1.Damage Type";
				var currentVal = What(field);
				if (!/force/i.test(currentVal)) return;
				var newVal = currentVal.replace(/Force\/?/ig, "")
					.replace("Bludg.", "Bludgeoning")
					.replace("Pierc.", "Piercing")
					.replace("Slash.", "Slashing")
					.replace(/^B\/P$/i, "Bludg./Pierc.");
				Value(field, newVal);
			},
		}, {
			name: "Bestial Fury",
			minlevel: 11,
			description: "(Beast Master 11). When commanded to do a Beast's Strike, the beast can make two Beast's Strikes. Once per turn, the beast can benefit from its master's *Hunter's Mark* bonus damage when it attacks a creature affected by that spell.",
			joinString: " ",
			eval: function (prefix, lvl) {
				Value(prefix + "Comp.Use.Attack.perAction", 2);
			},
			removeeval: function (prefix, lvl) {
				Value(prefix + "Comp.Use.Attack.perAction", 1);
			},
		}],
	},
};
AddSubClass("ranger", "beast master", {
	regExpSearch: /^(?=.*beast)(?=.*master).*$/i,
	subname: "Beast Master",
	fullname: "Beast Master",
	source: [["PHB24", 122]],
	features: {
		"subclassfeature3": {
			name: "Primal Companion",
			source: [["PHB24", 122]],
			minlevel: 3,
			description: desc([
				"When I finish a Long Rest, I can summon a Beast of the Land, Sea, or Sky within 5 ft.",
				"I choose what kind of animal it is, fitting with its stats, but it always has primal markings.",
				"If I already have a Primal Companion, the old one vanishes when the new one appears.",
				"The beast is friendly to me and my allies and obeys my commands. It vanishes if I die.",
				"***The Beast in Combat***. It acts during my turn and can move and use its Reaction on its own.",
				"Unless I use a Bonus Action to command it, it only takes the Dodge action.",
				"I can forgo one attack of my Attack action to command it to take the Beast's Strike action.",
				"If I'm Incapacitated, the beast acts on its own and isn't limited to the Dodge action.",
				"***Restoring the Beast***. As a Magic action if the beast died within the last hour, I can touch it and expend a spell slot to have it return to life with all its Hit Points restored.",
			]),
			action: [
				["bonus action", " (command)"],
				["action", " (revive)"],
			],
			creaturesAdd: [
				["Beast of the Land", true],
				["Beast of the Sea",  true],
				["Beast of the Sky",  true],
			],
			creatureOptions: [
				Object.assign({}, PHB_BeastMaster.baseCreature, {
					name: "Beast of the Land",
					source: [["PHB24", 123]],
					size: 3,
					hp: 20,
					hd: [3, 8],
					speed: "40 ft, Climb 40 ft",
					scores: [14, 14, 15, 8, 14, 11],
					senses: "Darkvision 60 ft",
					attacks: [{
						name: "Beast's Strike (\u273D)",
						ability: 1, // will be overridden by useSpellMod
						damage: [1, 8, "B/P/S"],
						modifiers: ["", "Str+oWis"],
						range: "Melee (5 ft)",
						description: "If moved 20 ft and hit: +1d6 damage \x26 \u2264Large knocked Prone, see Charge",
						abilitytodamage: false,
						tooltip: "The Beast of the Land's Strike can deal Bludgeoning, Piercing, or Slashing damage (my choice when I summon the beast).\n\nIf the beast moved at least 20 ft straight toward the target before the hit, the target takes an extra 1d6 damage of the same type, and the target has the Prone condition if it is a Large or smaller creature.",
						useSpellMod: "ranger",
					}],
					actions: [{
						name: "Charge",
						description: "If the beast moves at least 20 ft straight toward a target and hits it with a Beast's Strike, " + (typePF ? "it" : "the target") + " takes +1d6 damage, and is knocked Prone if it's Large or smaller.",
					}],
					notes: [{
						name: "Beast's Strike Damage Type",
						description: "The damage type of the beast's attack can be Bludgeoning, Piercing, or Slashing damage, which is chosen by its master when they summon the beast.",
						bulletString: "(\u273D)",
					}],
				}),
				Object.assign({}, PHB_BeastMaster.baseCreature, {
					name: "Beast of the Sky",
					source: [["PHB24", 124]],
					size: 4,
					hp: 16,
					hd: [3, 6],
					speed: "10 ft, Fly 60 ft",
					scores: [6, 16, 13, 8, 14, 11],
					senses: "Darkvision 60 ft",
					attacks: [{
						name: "Beast's Strike",
						ability: 2, // will be overridden by useSpellMod
						damage: [1, 4, "slashing"],
						modifiers: ["", "Dex+oWis"],
						range: "Melee (5 ft)",
						description: "",
						abilitytodamage: false,
						useSpellMod: "ranger",
					}],
					actions: [{
						name: "Flyby",
						description: "The beast doesn't provoke Opportunity Attacks when it flies out of an enemy's reach.",
					}],
				}),
				Object.assign({}, PHB_BeastMaster.baseCreature, {
					name: "Beast of the Sea",
					source: [["PHB24", 124]],
					size: 3,
					hp: 20,
					hd: [3, 8],
					speed: "5 ft, Swim 60 ft",
					scores: [14, 14, 15, 8, 14, 11],
					senses: "Darkvision 90 ft",
					attacks: [{
						name: "Beast's Strike (\u273D)",
						ability: 1, // will be overridden by useSpellMod
						damage: [1, 6, "Bludg./Pierc."],
						modifiers: ["", "Str+oWis"],
						range: "Melee (5 ft)",
						abilitytodamage: false,
						description: "Hit: Grappled (Ranger spell save DC to escape)",
						tooltip: "The Beast of the Sky's Strike can deal Bludgeoning or Piercing damage (my choice when I summon the beast).\n\nAny target hit by the Beast's Strike has the Grappled condition (escape DC equals my spell save DC).",
						useSpellMod: "ranger",
					}],
					actions: [{
						name: "Amphibious",
						description: "The beast can breathe air and water.",
					}],
					notes: [{
						name: "Beast's Strike Damage Type",
						description: "The damage type of the beast's attack can be Bludgeoning or Piercing damage, which is chosen by its master when they summon the beast.",
						bulletString: "(\u273D)",
					}],
				}),
			],
		},
		"subclassfeature7": {
			name: "Exceptional Training",
			source: [["PHB24", 123]],
			minlevel: 7,
			description: desc([
				"When I take a Bonus Action to command my Primal Companion to take an action, I can also command it to take the Dash, Disengage, Dodge, or Help action using its Bonus Action.",
				"I can have the beast deal my choice of Force or its normal damage type with its attacks.",
			]),
		},
		"subclassfeature11": {
			name: "Bestial Fury",
			source: [["PHB24", 123]],
			minlevel: 11,
			description: desc([
				"When I command my Primal Companion to do a Beast's Strike, the beast can do so twice.",
				"Once per turn, it can deal my Hunter's Mark bonus damage when it hits an affected target.",
			]),
		},
		"subclassfeature15": {
			name: "Share Spells",
			source: [["PHB24", 123]],
			minlevel: 15,
			description: desc("When I cast a spell on myself, I can also affect my Primal Companion if it is within 30 ft."),
		},
	},
}, true);
AddSubClass("ranger", "fey wanderer", {
	regExpSearch: /^(?=.*fey)(?=.*wanderer).*$/i,
	subname: "Fey Wanderer",
	fullname: "Fey Wanderer",
	source: [["PHB24", 124]],
	features: {
		"subclassfeature3": {
			name: "Dreadful Strikes",
			source: [["PHB24", 125]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"When I hit a creature with a weapon, I can deal an extra 1d" + (n < 11 ? 4 : 6) + " Psychic damage.",
					"A creature can only take this extra damage once per turn.",
				]);
			}),
			spellcastingExtra: ["charm person", "misty step", "summon fey", "dimension door", "mislead"],
			additional: levels.map(function (n) {
				return "1d" + (n < 11 ? 4 : 6) + " Psychic damage";
			}),
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.isWeapon && classes.known.ranger) {
							var die = classes.known.ranger.level < 11 ? 4 : 6;
							fields.Description += (fields.Description ? "; " : "") + "1/turn/target +1d" + die + " Psychic dmg";
						}
					},
					"All weapons get the bonus damage from my Dreadful Strikes added to their description. This is +1d4 Psychic damage that I can deal when I hit a creature with a weapon, but a creature can only take this extra damage once per turn. The damage increases to 1d6 at Ranger level 11.",
				],
			},
		},
		"subclassfeature3.1": function () {
			var choices = ["Deception", "Performance", "Persuasion"];
			var addMods = choices.concat(["Intimidation"]);
			var a = {
				name: "Otherworldly Glamour",
				source: [["PHB24", 124]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc(
					"I can add my Wisdom modifier to Charisma checks (min 1) and gain proficiency in my choice of Deception, Performance, or Persuasion."
				),
				addMod: addMods.map(function (skillName) {
					return {
						type: "skill", field: skillName, mod: "max(1|Wis)",
						text: "I can add my Wisdom modifier to Charisma checks (min 1).",
					};
				}),
				choices: choices,
			};
			for (var i = 0; i < choices.length; i++) {
				var skill = choices[i];
				var attr = skill.toLowerCase();
				var wisdom = skill === "Performance" && !typePF ? "Wis" : "Wisdom";
				a[attr] = {
					name: "Otherworldly Glamour: " + skill,
					description: desc("I can add my " + wisdom + " modifier to Charisma checks (min 1). I gain proficiency in " + skill + "."),
					skills: [skill],
				}
			};
			return a;
		}(),
		"subclassfeature7": {
			name: "Beguiling Twist",
			source: [["PHB24", 125]],
			minlevel: 7,
			description: desc([
				"As a Reaction when a creature that I can see within 120 ft or I succeeds on a save against being Charmed or Frightened, I can force another creature within 120 ft to make a Wisdom save or be Charmed or Frightened (my choice) for 1 min.",
				"An affected creature can repeat its save at the end of each of its turns to end the condition.",
				"I have Advantage on saves against being Charmed or Frightened.",
			]),
			action: [["reaction", ""]],
			savetxt: { adv_vs: ["Charmed", "Frightened"] },
		},
		"subclassfeature11": {
			name: "Fey Reinforcements",
			source: [["PHB24", 125]],
			minlevel: 11,
			description: desc([
				"I can cast *Summon Fey* without a Material component.",
				"I can choose to cast it without requiring Concentration, but then its duration is 1 minute.",
				"Once per Long Rest, I can cast *Summon Fey* without expending a spell slot.",
			]),
			usages: 1,
			recovery: "Long Rest",
			spellChanges: {
				"summon fey": {
					components: "V,S",
					compMaterial: "",
					duration: "1min/conc,1h",
					description: "Chosen Fey Spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see book",
					changes: "I can cast *Summon Fey* without a Material component. I can also choose to cast it in a way that it doesn't require concentration, but then it has a duration of 1 minute. Once per Long Rest, I can cast it without expending a spell slot.",
					firstCol: "oncelr+markedbox",
				},
			},
		},
		"subclassfeature15": {
			name: "Misty Wanderer",
			source: [["PHB24", 125]],
			minlevel: 15,
			description: desc([
				"I can cast *Misty Step* without using a spell slot several times per Long Rest.",
				"When I cast *Misty Step*, I can bring along one willing creature that I can see within 5 ft.",
			]),
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
			spellChanges: {
				"misty step": {
					description: "Teleport myself and 1 willing crea I can see within 5 ft up to 30 ft to an unoccupied space I can see",
					changes: "I can bring along one willing creature that I can see within 5 ft when I cast *Misty Step*. I can cast *Misty Step* without using a spell slot a number of times equal to my Wisdom modifier (min 1) per Long Rest.",
					firstCol: "oncelr+markedbox",
				},
			},
		},
	},
}, true);
AddSubClass("ranger", "gloom stalker", {
	regExpSearch: /^(?=.*gloom)(?=.*stalker).*$/i,
	subname: "Gloom Stalker",
	fullname: "Gloom Stalker",
	source: [["PHB24", 125]],
	features: {
		"subclassfeature3": {
			name: "Dread Ambusher",
			source: [["PHB24", 125]],
			minlevel: 3,
			description: desc([
				"***Ambusher's Leap***. My Speed is increased by 10 ft during my first turn each combat.",
				"***Initiative Bonus***. I can add my Wisdom modifier to my Initiative rolls.",
			]),
			addMod: [{
				type: "skill", field: "Init", mod: "Wis",
				text: "I can add my Wisdom modifier to my Initiative rolls.",
			}],
			spellcastingExtra: ["disguise self", "rope trick", "fear", "greater invisibility", "seeming"],
		},
		"subclassfeature3.1": { // includes Stalker's Flurry
			name: "Dreadful Strike",
			source: [["PHB24", 125]],
			minlevel: 3,
			description: levels.map(function (n) {
				var lines = [
					"Once per turn when I hit a creature with a weapon, I can deal it +2d" + (n < 11 ? 6 : 8) + " Psychic damage.",
				];
				if (n >= 11) {
					lines.push(
						"When I use this feature I can cause one of the following additional effects.",
						" \u2022 ***Sudden Strike***. I can make another attack with the same weapon against a different creature within 5 ft of the original target if that creature is within the weapon's range.",
						" \u2022 ***Mass Fear***. The target and each creature within 10 ft of it must make a Wisdom save or be Frightened until the start of my next turn."
					);
				}
				return desc(lines);
			}),
			usages: levels.map(function (n) {
				return n < 3 ? "" : n < 11 ? "Wisdom modifier per " : "Wis mod per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: typePF ? "LR" : "Long Rest",
			additional: levels.map(function (n) {
				return n < 11 ? "2d6" : "2d8 \x26 effect";
			}),
		},
		"subclassfeature3.2": {
			name: "Umbral Sight",
			source: [["PHB24", 125]],
			minlevel: 3,
			description: desc([
				"I gain 60 ft Darkvision, or increase my Darkvision by 60 ft if I already have it.",
				"While in Darkness, I gain the Invisible condition to creatures relying on Darkvision to see me.",
			]),
			vision: [["Darkvision", "fixed 60"], ["Darkvision", "+60"]],
		},
		"subclassfeature7": {
			name: "Iron Mind",
			source: [["PHB24", 126]],
			minlevel: 7,
			description: " [auto-selected]",
			choices: [
				"Wisdom save proficiency [default]",
				"Intelligence save proficiency (req: Wis save prof)",
				"Charisma save proficiency (req: Wis save prof)",
			],
			defaultChoice: "wisdom save proficiency [default]",
			"wisdom save proficiency [default]": {
				name: "Iron Mind",
				description: desc("I gain proficiency with Wisdom saves unless I already have it, in which case I can choose proficiency in Intelligence or Charisma saves instead."),
				saves: ["Wis"],
			},
			"intelligence save proficiency (req: wis save prof)": {
				name: "Iron Mind: Intelligence",
				description: desc("I gain proficiency with Intelligence saves."),
				saves: ["Int"],
				prereqeval: function () {
					var oField = tDoc.getField("Wis ST Prof");
					if (!oField.isBoxChecked(0) || !oField.userName) return false;
					var otherSources = oField.userName.replace(/[\n\r]+.*\bIron Mind\b.*/ig, "").match(/\n/g);
					return otherSources && otherSources.length;
				},
			},
			"charisma save proficiency (req: wis save prof)": {
				name: "Iron Mind: Charisma",
				description: desc("I gain proficiency with Charisma saves."),
				saves: ["Cha"],
				prereqeval: function () {
					var oField = tDoc.getField("Wis ST Prof");
					if (!oField.isBoxChecked(0) || !oField.userName) return false;
					var otherSources = oField.userName.replace(/[\n\r]+.*\bIron Mind\b.*/ig, "").match(/\n/g);
					return otherSources && otherSources.length;
				},
			},
		},
		"subclassfeature11": {
			name: "Stalker's Flurry",
			source: [["PHB24", 126]],
			minlevel: 11,
			description: " [improves Dreadful Strike]",
		},
		"subclassfeature15": {
			name: "Shadowy Dodge",
			source: [["PHB24", 126]],
			minlevel: 15,
			description: desc([
				"As a Reaction when a creature attacks me, I can impose Disadvantage on its attack roll.",
				"After the attack, hit or miss, I can teleport up to 30 ft to an unoccupied space I can see.",
			]),
			action: [["reaction", ""]],
		},
	},
}, true);

// Rogue Subclasses
var PHB_ArcaneTrickster = {
	cantrips: levels.map(function (n) {
		return n < 3 ? 0 : n < 10 ? 2 : 3;
	}),
	spells: [0, 0, 3, 4, 4, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 11, 11, 12, 13],
};
AddSubClass("rogue", "arcane trickster", {
	regExpSearch: /^(?=.*(trickster|rogue|miscreant))(?=.*\b(eldritch|arcane|magic|mage|witch)\b).*$/i,
	subname: "Arcane Trickster",
	fullname: "Arcane Trickster",
	source: [["PHB24", 132]],
	spellcastingAbility: 4,
	spellcastingFactor: 3,
	spellcastingList: {
		class: "wizard",
		level: [0, 4],
	},
	spellcastingKnown: {
		cantrips: PHB_ArcaneTrickster.cantrips,
		spells: PHB_ArcaneTrickster.spells,
	},
	features: {
		"subclassfeature3": {
			name: "Spellcasting",
			source: [["PHB24", 132]],
			minlevel: 3,
			description: desc(
				"I can cast Wizard cantrips/spells I know, using Intelligence as spellcasting ability. I can use Arcane Focus as Spellcasting Focus for them. I can swap 1 spell when I gain a Rogue level."
			),
			additional: levels.map(function (n, i) {
				return n < 3 ? "" : PHB_ArcaneTrickster.cantrips[i] + " cantrips \x26 " + PHB_ArcaneTrickster.spells[i] + " spells known";
			}),
		},
		"subclassfeature3.1": {
			name: "Mage Hand Legerdemain",
			source: [["PHB24", 133]],
			minlevel: 3,
			description: desc(
				"I can cast *Mage Hand* as a Bonus Action and can make the hand Invisible. I can control it as a Bonus Action and through it can make Dexterity (Sleight of Hand) checks."
			),
			spellChanges: {
				"mage hand": {
					time: "Bns",
					description: "(In)visible hand, carries \u226410lb; Bns to control \x26 move 30ft; make Sleight of Hand checks; ends if recast",
					changes: "My Mage Hand Legerdemain class feature makes *Mage Hand* a Bonus Action to cast and control, enables Dexterity (Sleight of Hand) checks and can make the spectral hand invisible.",
				},
			},
			spellcastingBonus: [{
				name: "Mage Hand cantrip",
				spells: ["mage hand"],
				selection: ["mage hand"],
			}],
		},
		"subclassfeature9": {
			name: "Magical Ambush",
			source: [["PHB24", 133]],
			minlevel: 9,
			description: desc(
				"If I have the Invisible condition when I cast a spell on a creature, it has Disadvantage on any saving throw it makes against the spell on the same turn."
			),
		},
		"subclassfeature13": {
			name: "Versatile Trickster",
			source: [["PHB24", 133]],
			minlevel: 13,
			description: " [improves Cunning Strike: Trip]",
		},
		// Update Trip cunning strike option
		"cunning strike": Object.assign({}, ClassList.rogue.features["cunning strike"], {
			trip: Object.assign({}, ClassList.rogue.features["cunning strike"].trip, {
				description: levels.map(function (n) {
					var originalDescription = ClassList.rogue.features["cunning strike"].trip.description;
					return n < 13 ? originalDescription : originalDescription + " I can also do the same to a target within 5 ft of my *Mage Hand*.";
				}),
			}),
		}),
		"subclassfeature17": {
			name: "Spell Thief",
			source: [["PHB24", 133]],
			minlevel: 17,
			description: desc(
				"As a Reaction after a creature casts a spell that targets me or includes me in its area, I can have the creature make an Intelligence save (spell save DC) or I negate the spell's effect against me. If the spell is at least level 1 and of a level I can cast, I steal its knowledge and for the next 8 hours, I have it prepared and the creature can't cast it during that time."
			),
			additional: "if spell stolen",
			usages: 1,
			recovery: "Long Rest",
			action: [["reaction", ""]],
		},
	},
}, true);
AddSubClass("rogue", "assassin", {
	regExpSearch: /^(?!.*(barbarian|bard|cleric|druid|fighter|monk|paladin|ranger|sorcerer|warlock|wizard))(?=.*assassin).*$/i,
	subname: "Assassin",
	fullname: "Assassin",
	source: [["PHB24", 134]],
	abilitySave: 2,
	features: {
		"subclassfeature3": {
			name: "Assassinate",
			source: [["PHB24", 134]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"***Surprising Strikes***. During the first round of combat, my Sneak Attack deals +" + n + " damage (Rogue level), and I have Advantage on attacks against creatures that haven't taken a turn.",
					"***Initiative***. I have Advantage on Initiative rolls.",
				]);
			}),
			advantages: [["Initiative", true]],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "+" + n + " Sneak Attack damage on 1st round"
			}),
		},
		"subclassfeature3.1": {
			name: "Assassin's Tools",
			source: [["PHB24", 134]],
			minlevel: 3,
			description: desc("I gain a Disguise Kit and a Poisoner's Kit and have proficiency with them."),
			toolProfs: ["Disguise Kit", "Poisoner's Kit"],
			eval: function () {
				// Perhaps first ask the user if they want these added and include a warning that they aren't automatically removed when this feature is removed...
				[ToolsList["disguise kit"], ToolsList["poisoner's kit"]].forEach(function (kit) {
					AddToInv("gear", "l", kit.name, "", kit.weight);
				});
			},
		},
		"subclassfeature9": {
			name: "Infiltration Expertise",
			source: [["PHB24", 134]],
			minlevel: 9,
			description: desc(
				"***Masterful Mimicry***. I can mimic another person's speech and handwriting if I spend 1 hour studying them. ***Roving Aim***. My Speed isn't reduced to 0 by using Steady Aim."
			),
		},
		// Update Steady Aim to remove the Speed = 0 sentence from level 9 onwards
		"steady aim": Object.assign({}, ClassList.rogue.features["steady aim"], {
			description: levels.map(function (n) {
				var originalDescription = ClassList.rogue.features["steady aim"].description;
				return n < 9 ? originalDescription : originalDescription.match(/[\s\S]*?\./)[0];
			}),
		}),
		"subclassfeature13": {
			name: "Envenom Weapons",
			source: [["PHB24", 134]],
			minlevel: 13,
			description: " [improves Cunning Strike: Poison]",
		},
		// Update Cunning Strike: Poison option to include the extra damage from level 13 onwards
		"cunning strike": Object.assign({}, ClassList.rogue.features["cunning strike"], {
			poison: Object.assign({}, ClassList.rogue.features["cunning strike"].poison, {
				description: levels.map(function (n) {
					return n < 13 ? ClassList.rogue.features["cunning strike"].poison.description : desc(
						"If I have a Poisoner's Kit on my person, I can add a toxin to my strike. The target must make a Constitution save or be Poisoned for 1 min and take 2d6 Poison damage. It can repeat the save at the end of each of its turns to end this or take 2d6 Poison damage on a failure. Damage from this feature ignores Resistance to Poison damage."
					);
				}),
			}),
		}),
		"subclassfeature17": {
			name: "Death Strike",
			source: [["PHB24", 134]],
			minlevel: 17,
			description: desc(
				"When I hit with my Sneak Attack on the first round of a combat, the target must succeed on a Constitution saving throw (DC 8 + Dexterity modifier + Proficiency Bonus), or the attack's damage is doubled."
			),
		},
	},
}, true);
AddSubClass("rogue", "soulknife", {
	regExpSearch: /soulknife/i,
	subname: "Soulknife",
	fullname: "Soulknife",
	source: [["PHB24", 135]],
	features: {
		"subclassfeature3": {
			name: "Psionic Energy Dice",
			source: [["PHB24", 135]],
			minlevel: 3,
			description: levels.map(function (n) {
				return n >= 18 ? "" : desc([
					"I gain a pool of Psionic Energy Dice (PsiD) that fuel my Soulknife abilities.",
					"I regain one expended PsiD on a Short Rest and regain all PsiD after a Long Rest.",
				]);
			}),
			additional: "regain 1/SR",
			usages: levels.map(function (n, i) {
				if (n < 3) return "";
				var diceNumber = n < 5 ? 4 : n < 9 ? 6 : n < 13 ? 8 : n < 17 ? 10 : 12;
				return diceNumber + "d" + PHB_PsiDSize[i] + " per ";
			}),
			recovery: "Long Rest",
		},
		"subclassfeature3.1": {
			name: "Psionic Power",
			source: [["PHB24", 135]],
			minlevel: 3,
			description: levels.map(function (n, i) {
				return desc([
					"***Psi-Bolstered Knack***. If I fail an ability check using a skill or tool with which I am proficient, I can add +1d" + PHB_PsiDSize[i] + " (PsiD) to the check. The PsiD is only expended if the check then succeeds.",
					"***Psychic Whispers (1/LR or PsiD)***. As a Magic action, I can choose up to Prof Bonus creatures that I can see. For 1d" + PHB_PsiDSize[i] + " (PsiD) hours, while within 1 mile, I can communicate telepathically with each. Each can end (no action). I can expend a PsiD to restore use of this feature.",
				]);
			}),
			action: [["action", "Psychic Whispers"]],
			extraLimitedFeatures: [{
				name: "Psychic Whispers",
				usages: 1,
				recovery: "Long Rest",
				altResource: "PsiD",
			}],
		},
		"subclassfeature3.2": {
			name: "Psychic Blades",
			source: [["PHB24", 136]],
			minlevel: 3,
			description: levels.map(function (n) {
				return n < 17 ? " (see third page)" : undefined;
			}),
			action: [["bonus action", "Psychic Blade 1d4 (after Attack action)"]],
			weaponOptions: [{
				regExpSearch: /^(?=.*psychic)(?=.*blade).*$/i,
				name: "Psychic Blade",
				source: [["PHB24", 136]],
				ability: 1,
				type: "Simple",
				damage: [1, 6, "psychic"],
				range: "Melee, 60/120 ft",
				description: "Finesse, Thrown; Bonus Action: 1d4 instead of 1d6",
				abilitytodamage: true,
				selectNow: true,
				mastery: "vex",
				masteryAlways: true,
			}],
			"psychic blades": {
				name: "Psychic Blades",
				extraname: "Soulknife 3",
				description: desc([
					"Whenever I take the Attack action or make an Opportunity Attack, I can make the attack with a Psychic Blade. I require a free hand to manifest a blade. The blade disappears after the attack and leaves no mark.",
					"As a Bonus Action after I attack with the blade on my turn, I can make an attack with a second psychic blade on the same turn if I have my other hand free to create it. The damage die of this attack is 1d4.",
				]),
			},
			"psychic blade: vex": {
				name: "Psychic Blade: Vex",
				extraname: "Psychic Blades, Soulknife 3",
				description: desc(WeaponMasteriesList.vex.description),
			},
			autoSelectExtrachoices: [{
				extrachoice: "psychic blades",
			}, {
				extrachoice: "psychic blade: vex",
			}],
		},
		"subclassfeature9": {
			name: "Soul Blades",
			source: [["PHB24", 136]],
			minlevel: 9,
			description: levels.map(function (n, i) {
				return desc([
					"***Homing Strikes***. If I make an attack with Psychic Blade and miss, I can add +1d" + PHB_PsiDSize[i] + " (PsiD) to the attack roll. The PsiD is only expended if it causes the attack to hit.",
					"***Psychic Teleportation (1 PsiD)***. As a Bonus Action if I have an empty hand, I can expend 1 PsiD to teleport to an unoccupied space that I can see up to 1d" + PHB_PsiDSize[i] + " (PsiD) times 10 ft away.",
				]);
			}),
			action: [["bonus action", "Psychic Teleportation"]],
		},
		subclassfeature13: {
			name: "Psychic Veil",
			source: [["PHB24", 136]],
			minlevel: 13,
			description: desc(
				"As a Magic action, I can become Invisible for 1 hour or until I dismiss this effect, damage a creature, or force one to make a save. I can expend a PsiD to restore use of this feature."
			),
			action: [["action", ""]],
			usages: 1,
			recovery: "Long Rest",
			altResource: "PsiD",
		},
		subclassfeature17: {
			name: "Rend Mind",
			source: [["PHB24", 136]],
			minlevel: 17,
			description: desc(
				"When I hit a Sneak Attack with Psychic Blades, I can have the target make a Wis save (DC 8 + Dex mod + PB) or be Stunned for 1 min. It can repeat the save at the end of its turns."
			),
			usages: 1,
			recovery: "Long Rest",
			altResource: "3 PsiD",
		},
		// Shorten/hide core Rogue abilities to allow all Soulknife abilities to fit
		"devious strikes": Object.assign({}, ClassList.rogue.features["devious strikes"], {
			description: levels.map(function (n) {
				return n < 17 ? ClassList.rogue.features["devious strikes"].description : undefined;
			}),
		}),
		"cunning strike": Object.assign({}, ClassList.rogue.features["cunning strike"], {
			description: levels.map(function (n) {
				return n < 20 ? ClassList.rogue.features["cunning strike"].description : " (" + (typePF ? "" : "see ") + "third page)";
			}),
		}),
	},
}, true);

// Sorcerer Subclasses
var PHB_AberrantSorcerer = AddSubClass("sorcerer", "aberrant", {
	regExpSearch: /^(?=.*aberrant)(?=.*(sorcerer|sorcery|mind)).*$/i,
	subname: "Aberrant Sorcery",
	subnameShort: "Aberrant",
	fullname: "Aberrant Sorcerer",
	source: [["PHB24", 145]],
	features: {
		"subclassfeature3": {
			name: "Psionic Spells",
			source: [["PHB24", 145]],
			minlevel: 3,
			spellcastingExtra: ["mind sliver", "arms of hadar", "dissonant whispers", "calm emotions", "detect thoughts", "hunger of hadar", "sending", "evard's black tentacles", "summon aberration", "rary's telepathic bond", "telekinesis"],
			spellcastingExtraApplyNonconform: true,
			autoSelectExtrachoices: [{
				extrachoice: "psionic spells",
			}],
			"psionic spells": {
				name: "Psionic Spells",
				extraname: "Aberrant Sorcerer 3",
				description: "Will be set below, at the end of this add-on script.",
				// See bottom of this file
			},
		},
		"subclassfeature3.1": {
			name: "Telepathic Speech",
			source: [["PHB24", 145]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc("As a Bonus Action, I can choose one creature that I can see within 30 ft. While we are within Charisma modifier miles (min 1) we can telepathically communicate in a language we both know. This lasts for " + n + " minutes (Sorcerer level) or until I use this feature again.");
			}),
			additional: levels.map(function (n) {
				return n + " minutes";
			}),
			action: [["bonus action", ""]],
		},
		"subclassfeature6": {
			name: "Psionic Sorcery",
			source: [["PHB24", 146]],
			minlevel: 6,
			description: desc([
				"When I cast a Psionic Spell (see third page), I can cast it by spending a number of Sorcery Points equal to its level instead of using a spell slot. If I do so, it requires no Verbal, Somatic, or Material components, unless they are consumed or have a cost specified.",
			]),
			additional: "1-9 Sorcery Points",
		},
		"subclassfeature6.1": {
			name: "Psychic Defenses",
			source: [["PHB24", 146]],
			minlevel: 6,
			description: desc(
				"I have Resistance to Psychic damage and Adv on saves against being Charmed or Frightened."
			),
			dmgres: ["Psychic"],
			savetxt: { adv_vs: ["Charmed", "Frightened"] },
		},
		"subclassfeature14": {
			name: "Revelation in Flesh",
			source: [["PHB24", 146]],
			minlevel: 14,
			description: desc([
				"As a Bonus Action, I can spend Sorcery Points to gain a benefit of my choice per Sorcery Point spent. These benefits last for 10 minutes. See third page for possible benefits.",
			]),
			"revelation in flesh": {
				name: "Revelation in Flesh Benefits",
				extraname: "Aberrant Sorcerer 14",
				description: desc([
					"***Aquatic Adaptation***. I gain a Swim Speed equal to twice my Speed. I can breathe underwater.",
					"***Glistening Flight***. I gain a Fly Speed equal to my Speed, and can hover.",
					"***See the Invisible***. I can see any Invisible creature within 60 ft that isn't behind Total Cover.",
					"***Wormlike Movement***. I can move through any space as narrow as 1 inch, and can spend 5 ft of movement to escape from nonmagical restraints or the Grappled condition.",
				]),
				additional: "1-4 Sorcery Points",
			},
			autoSelectExtrachoices: [{
				extrachoice: "revelation in flesh",
			}],
		},
		"subclassfeature18": {
			name: "Warping Implosion",
			source: [["PHB24", 146]],
			minlevel: 18,
			description: desc([
				"As a Magic action, I teleport to an unoccupied space that I can see within 120 ft.",
				"After I disappear, each creature within 30 ft of the space that I left takes 3d10 Force damage and is pulled straight toward that space, ending in an empty space as close to it as possible. Each creature can make a Strength save to halve the damage and not be pulled in.",
				"I can expend 5 Sorcery Points to restore use of this feature.",
			]),
			action: [["action", ""]],
			usages: 1,
			recovery: "Long Rest",
			altResource: "5 SP",
		},
	},
}, true);
AddSubClass("sorcerer", "clockwork", {
	regExpSearch: /^((?=.*(sorcerer|witch))(?=.*mechanus)|(?=.*clockwork)(?=.*(sorcerer|sorcery|soul))).*$/i,
	subname: "Clockwork Sorcery",
	subnameShort: "Clockwork",
	fullname: "Clockwork Sorcerer",
	source: [["PHB24", 146]],
	features: {
		"subclassfeature3": {
			name: "Restore Balance",
			source: [["PHB24", 146]],
			minlevel: 3,
			description: desc(
				"As a Reaction when I see a creature within 60 ft about to roll a d20 with Advantage or Disadvantage, I can prevent the roll from being affected by Advantage or Disadvantage."
			),
			action: ["Reaction", ""],
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "Long Rest",
			spellcastingExtra: ["alarm", "protection from evil and good", "aid", "lesser restoration", "dispel magic", "protection from energy", "freedom of movement", "summon construct", "greater restoration", "wall of force" ],
			spellcastingExtraApplyNonconform: true,
		},
		"subclassfeature6": {
			name: "Bastion of Law",
			source: [["PHB24", 147]],
			minlevel: 6,
			description: desc([
				"As a Magic action, I can expend 1 to 5 Sorcery Points to create a magical ward around me or another creature that I can see within 30 feet of me. The ward is represented by a number of d8s equal to the number of Sorcery Points spent to create it. When the warded creature takes damage, it can expend a number of those dice, roll them, and reduce the damage taken by the total rolled on those dice.",
				"The ward lasts until I finish a Long Rest or until I use this feature again.",
			]),
			additional: "1-5 Sorcery Points",
			action: [["action", ""]],
		},
		"subclassfeature14": {
			name: "Trance of Order",
			source: [["PHB24", 147]],
			minlevel: 14,
			description: desc(
				"As a Bonus Action, I can enter a state for 1 minute. For the duration, attack rolls against me can't benefit from Advantage, and whenever I make a D20 Test, I can treat a roll of 9 or lower on the d20 as a 10. I can expend 5 Sorcery Points to restore use of this feature."
			),
			action: [["bonus action", ""]],
			usages: 1,
			recovery: "Long Rest",
			altResource: "5 SP",
		},
		"subclassfeature18": {
			name: "Clockwork Cavalcade",
			source: [["PHB24", 147]],
			minlevel: 18,
			description: desc([
				"As a Magic action, I create the following effects in a 30-ft Cube originating from me.",
				" \u2022 ***Heal***. Restore 100 Hit Points divided as I choose among any creatures in the Cube.",
				" \u2022 ***Repair***. Any damaged objects entirely in the Cube are repaired instantly.",
				" \u2022 ***Dispel***. Every spell of level \u22646 ends on creatures and objects of my choice in the Cube.",
				"I can expend 7 Sorcery Points to restore use of this feature.",
			]),
			usages: 1,
			recovery: "Long Rest",
			altResource: "7 SP",
			action: [["action", ""]],
		},
	},
}, true);
AddSubClass("sorcerer", "wild magic", {
	regExpSearch: /^(?=.*(mage|magus|sorcerer|witch))(?=.*(wild|chaos|chaotic|limbo)).*$/i,
	subname: "Wild Magic",
	fullname: "Wild Mage",
	source: [["PHB24", 149]],
	features: {
		"subclassfeature3": {
			name: "Wild Magic Surge",
			source: [["PHB24", 149]],
			minlevel: 3,
			description: " [see Notes page for table]" + desc([
				"Once per turn, I can roll 1d20 immediately after I cast a Sorcerer spell with a spell slot.",
				"If I roll a 20, I roll on the Wild Magic Surge table to create a magical effect.",
				"If the magical effect is a spell, it cannot be affected by my Metamagic.",
			]),
			toNotesPage: [{
				name: "Wild Magic Surge Table",
				source: [["PHB24", 150]],
				popupName: "Wild Mage's Wild Magic Surge Table, part 1",
				additional: "results 01-44",
				note: [
					"My spellcasting can unleash surges of untamed magic. Once per turn, I can roll 1d20 immediately after I cast a Sorcerer spell with a spell slot. If I roll a 20, roll on the Wild Magic Surge table to create a magical effect.",
					"If the magical effect is a spell, it is too wild to be affected by my Metamagic.",
					[
						["1d100", "Effect"],
						["01\u201304", "For the next minute, I roll on this table at the start of each of my turns,"],
						["", "ignoring this result on subsequent rolls."],
						["05\u201308", "A creature that is Friendly towards me appears in a random " + (typePF ? "empty" : "unoccupied")],
						["", "space within 60 ft of me. The creature is under the DM's control and"],
						["", "disappears 1 minute later."],
						["", "**1d4**  **Creature**"],
						["", "  1    Modron Duodrone"],
						["", "  2    Flumph"],
						["", "  3    Modron Monodrone"],
						["", "  4    Unicorn"],
						["09\u201312", "For the next minute, I regain 5 " + (typePF ? "HP" : "Hit Points") + " at the start of each of my turns."],
						["13\u201316", "Creatures have Disadvantage on saving throws against the next spell"],
						["", "that I cast in the next minute that involves a saving throw."],
						["17\u201320", "I am subjected to an effect that lasts for 1 minute unless"],
						["", "its description says otherwise."],
						["", "**1d8**  **Effect**"],
						["", "  1    I am surrounded by faint, ethereal music that only creatures"],
						["", "        within 5 ft of me and I can hear."],
						["", "  2    My size increases by one size category."],
						["", "  3    I grow a long beard made of feathers that remains until I sneeze,"],
						["", "        at which point the feathers explode from my face and vanish."],
						["", "  4    I must shout when I speak."],
						["", "  5    Illusory butterflies flutter in the air within 10 ft of me."],
						["", "  6    An eye appears on my forehead, granting me Advantage on"],
						["", "        Wisdom (Perception) checks."],
						["", "  7    Pink bubbles float out of my mouth whenever I speak."],
						["", "  8    My skin turns a vibrant shade of blue for 24 hours or until"],
						["", "        the effect is ended by a *Remove Curse* spell."],
						["21\u201324", "For the next minute, all of my spells with a casting time of an action"],
						["", "have a casting time of a Bonus Action."],
						["25\u201328", "I am transported to the Astral Plane until the end of my next turn."],
						["", "I then return to the space that I previously occupied or the nearest"],
						["", "unoccupied space if that space is occupied."],
						["29\u201332", "The next time that I cast a spell that deals damage within the"],
						["", "next minute, don't roll the spell's damage dice for the damage."],
						["", "Instead use the highest number possible for each damage die."],
						["33\u201336", "I have Resistance to all damage for the next minute."],
						["37\u201340", "I turn into a potted plant until the start of my next turn. While I'm a",
						],
						["", "plant, I have the Incapacitated condition and have Vulnerability to all"],
						["", "damage. If I drop to 0 Hit Points, my pot breaks, and my form reverts."],
						["41\u201344", "For the next minute, I can teleport up to 20 ft as a Bonus Action"],
						["", "on each of my turns."],
					],
				],
			}, {
				name: "Wild Magic Surge Table",
				source: [["PHB24", 150]],
				popupName: "Wild Mage's Wild Magic Surge Table, part 2",
				additional: "results 45-00",
				note: [[
					["1d100", "Effect"],
					["45\u201348", "Up to three creatures that I choose within 30 ft of me and I have the"],
					["", "Invisible condition for 1 minute. This invisibility ends on a creature"],
					["", "immediately after it makes an attack, deals damage, or casts a spell."],
					["49\u201352", "A spectral shield hovers near me for the next minute,"],
					["", "granting me a +2 bonus to AC and immunity to Magic Missile."],
					["53\u201356", "I can take one extra action on this turn."],
					["57\u201360", "I cast a random spell. If the spell normally requires Concentration,"],
					["", "it doesn't require " + (typePF ? "it" : "Concentration") + " in this case; the spell lasts for its full duration."],
					["", "**1d10** **Spell**"],
					["", "  1    *Confusion*"],
					["", "  2    *Fireball*"],
					["", "  3    *Fog Cloud*"],
					["", "  4    *Fly* (cast on a random creature within 60 ft of me)"],
					["", "  5    *Grease*"],
					["", "  6    *Levitate* (cast on me)"],
					["", "  7    *Magic Missile* (cast as a level 5 spell)"],
					["", "  8    *Mirror Image*"],
					["", "  9    *Polymorph* (cast on me and if I fail the save, I turn into a Goat)"],
					["", "10    *See Invisibility*"],
					["61\u201364", "For the next minute, any flammable, nonmagical object that I touch"],
					["", "that isn't being worn or carried by another creature bursts into flame,"],
					["", "takes 1d4 Fire damage, and is burning."],
					["65\u201368", "If I die within the next hour, I immediately revive as if by the" + (typePF ? "\n\t" : " ") + "*Reincarnate* spell."],
					["69\u201372", "I have the Frightened condition until the end of my next turn."],
					["", "The DM determines the source of my fear."],
					["73\u201376", "I teleport up to 60 ft to an unoccupied space that I can see."],
					["77\u201380", "A random creature within 60 ft of me " + (typePF ? "is Poisoned" : "has the Poisoned condition") + " for 1d4 hours."],
					["81\u201384", "I radiate Bright Light in a 30-ft radius for the next minute."],
					["", "Any creature that ends its turn within 5 ft of me has the Blinded"],
					["", "condition until the end of its next turn."],
					["85\u201388", "Up to three creatures of my choice that I can see within 30 ft of me"],
					["", "take 1d10 Necrotic damage. I regain Hit Points equal to the sum of"],
					["", "the Necrotic damage dealt."],
					["89\u201392", "Up to three creatures of my choice that I can see within 30 ft of me"],
					["", "take 4d10 Lightning damage."],
					["93\u201396", "All creatures within 30 ft of me and I have Vulnerability to Piercing"],
					["", "damage for the next minute."],
					["97\u201300", "**1d6**  **Effect**"],
					["", "  1    I regain 2d10 Hit Points"],
					["", "  2    One ally of my choice within 300 ft of me regains 2d10 Hit Points"],
					["", "  3    I regain my lowest-level expended spell slot"],
					["", "  4    One ally of my choice within 300 ft of me regains their"],
					["", "        lowest-level expended spell slot"],
					["", "  5    I regain all expended Sorcery Points"],
					["", "  6    All the effects of row 17\u201320 affect me simultaneously."],
				]],
			}],
		},
		"subclassfeature3.1": {
			name: "Tides of Chaos",
			source: [["PHB24", 149]],
			minlevel: 3,
			description: desc([
				"I can give myself Advantage on one D20 Test before I roll the d20.",
				"(\u2736) When I cast a Sorcerer spell with a spell slot, I regain use of this feature.",
				"If I regain use of this feature by casting a spell, I roll on the Wild Magic Surge table.",
			]),
			usages: 1,
			recovery: "Long Rest",
			altResource: "\u2736",
		},
		"subclassfeature6": {
			name: "Bend Luck",
			source: [["PHB24", 149]],
			minlevel: 6,
			description: desc(
				"As a Reaction, after another creature that I can see rolls the d20 for a D20 Test, I can spend 1 Sorcery Point to apply 1d4 as a bonus or penalty (my choice) to the d20 roll."
			),
			action: [["reaction", ""]],
			additional: "1 Sorcery Point",
		},
		"subclassfeature14": {
			name: "Controlled Chaos",
			source: [["PHB24", 149]],
			minlevel: 14,
			description: desc("Whenever I roll on the Wild Magic Surge table, I can roll twice and use either number."),
		},
		"subclassfeature18": {
			name: "Tamed Surge",
			source: [["PHB24", 150]],
			minlevel: 18,
			description: desc([
				"After I cast a Sorcerer spell with a spell slot, I can create an effect of my choice from the Wild Magic Surge table instead of rolling on that table. I can choose any effect in the table except for the final row, and if the chosen effect involves a roll, I must make it.",
			]),
			usages: 1,
			recovery: "Long Rest",
		},
	},
}, true);

// Warlock Subclasses
AddSubClass("warlock", "archfey", {
	regExpSearch: /^(?=.*fey)(?=.*warlock).*$/i,
	subname: "Archfey Patron",
	source: [["PHB24", 159]],
	features: {
		"subclassfeature3": {
			name: "Steps of the Fey",
			source: [["PHB24", 159]],
			minlevel: 3,
			description: levels.map(function (n) {
				var lines = [
					"I can cast *Misty Step* without expending a spell slot.",
					"Whenever I cast *Misty Step* this way, I can choose one of the following additional effects.",
					" \u2022 ***Refreshing Step***. After I teleport, either one creature that I can see within 10 ft or I gains 1d10 Temporary Hit Points.",
					" \u2022 ***Taunting Step***. Creatures within 5 ft of the space that I left must make a Wisdom save or have Disadv on attack rolls against creatures other than me until the start of my next turn.",
				];
				if (n >= 6) {
					lines.push(
						" \u2022 ***Disappearing Step***. I am Invisible until the start of my next turn or until I make an attack roll, deal damage, or cast a spell.",
						" \u2022 ***Dreadful Step***. Creatures within 5 feet of the space that I left or appeared in must make a Wisdom save or take 2d10 Psychic damage."
					);
				}
				return desc(lines);
			}),
			recovery: "Long Rest",
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			spellcastingExtra: ["calm emotions", "faerie fire", "misty step", "phantasmal force", "sleep", "blink", "plant growth", "dominate beast", "greater invisibility", "dominate person", "seeming"],
			spellcastingExtraApplyNonconform: true,
		},
		"subclassfeature6": {
			name: "Misty Escape",
			source: [["PHB24", 159]],
			minlevel: 6,
			description: " [improves Steps of the Fey]" +
				desc("As a Reaction when I take damage, I can cast *Misty Step*."),
			action: [["reaction", ""]],
		},
		"subclassfeature10": {
			name: "Beguiling Defenses",
			source: [["PHB24", 159]],
			minlevel: 10,
			description: desc([
				"As a Reaction after a creature that I can see hits me with an attack, I can halve the damage and force the attacker to make a Wisdom save or take Psychic damage equal to the damage that I took. I can expend a Pact Magic spell slot (PSS) to restore use of this feature.",
				"I am immune to the Charmed condition.",
			]),
			action: [["reaction", ""]],
			savetxt: { immune: ["Charmed"] },
			usages: 1,
			recovery: "Long Rest",
			altResource: "PSS",
		},
		"subclassfeature14": {
			name: "Bewitching Magic",
			source: [["PHB24", 160]],
			minlevel: 14,
			description: desc(
				"After I cast an Enchantment or Illusion spell using an action and a spell slot, I can cast *Misty Step* as part of the same action and without expending a spell slot."
			),
		},
	},
}, true);
AddSubClass("warlock", "celestial", {
	regExpSearch: /^(?=.*warlock)(?=.*celestial).*$/i,
	subname: "Celestial Patron",
	source: [["PHB24", 160]],
	features: {
		"subclassfeature3": {
			name: "Healing Light",
			source: [["PHB24", 160]],
			minlevel: 3,
			description: desc([
				"I have a pool of d6s equal to my Warlock level plus 1 that I can use to heal.",
				"As a Bonus Action, I can expend and roll up to my " + (typePF ? "Charisma" : "Cha") + " modifier number of dice from it.",
				"I restore Hit Points equal to the result to myself or a creature that I can see within 60 ft.",
			]),
			action: [["bonus action", ""]],
			usages: levels.map(function (n) {
				return n < 3 ? "" : n + 1 + "d6 per ";
			}),
			recovery: "Long Rest",
			spellcastingExtra: ["aid", "cure wounds", "guiding bolt", "lesser restoration", "light", "sacred flame", "daylight", "revivify", "guardian of faith", "wall of fire", "greater restoration", "summon celestial"],
			spellcastingExtraApplyNonconform: true,
		},
		"subclassfeature6": {
			name: "Radiant Soul",
			source: [["PHB24", 160]],
			minlevel: 6,
			description: desc([
				"Once per turn, when a spell that I cast deals Radiant or Fire damage, I can add my Charisma modifier to that spell's damage against one of the spell's targets.",
				"I have Resistance to Radiant damage.",
			]),
			dmgres: ["Radiant"],
			calcChanges: {
				atkCalc: [
					function (fields, v, output) {
						if (v.isSpell && /fire|radiant/i.test(fields.Damage_Type)) {
							output.extraDmg += What("Cha Mod");
						};
					},
					"Cantrips and spells that deal Radiant or Fire damage get my Charisma modifier added to their damage to one target.",
				],
				spellAdd: [
					function (spellKey, spellObj, spName) {
						if (!spellObj.psionic) return genericSpellDmgEdit(spellKey, spellObj, "fire|radiant", "Cha", true);
					},
					"Cantrips and spells that deal Radiant or Fire damage get my Charisma modifier added to their damage to one target.",
				],
			},
		},
		"subclassfeature10": {
			name: "Celestial Resilience",
			source: [["PHB24", 161]],
			minlevel: 10,
			description: levels.map(function (n) {
				return desc([
					"Whenever I use my Magical Cunning feature or finish a Short or Long Rest, I gain a number of Temporary Hit Points equal to " + n + " (Warlock level) plus my Charisma modifier.",
					"When I gain these, up to five creatures that I can see each gain a number of Temporary Hit Points equal to " + Math.floor(n / 2) + " (half Warlock level) plus my Charisma modifier.",
				]);
			}),
		},
		"subclassfeature14": {
			name: "Searing Vengeance",
			source: [["PHB24", 161]],
			minlevel: 14,
			description: desc([
				"When an ally within 60 ft or I are about to make a Death Saving Throw, I can cause them to regain Hit Points equal to half their Hit Point maximum and end their Prone condition.",
				"Each creature of my choice that is within 30 ft of the healed creature takes Radiant damage equal to 2d8 + my Charisma modifier, and they gain the Blinded condition until the end of the turn.",
			]),
			usages: 1,
			recovery: "Long Rest",
		},
	},
}, true);
AddSubClass("warlock", "great old one", {
	regExpSearch: /^(((?=.*(tharizdun|cthulhu))(?=.*warlock))|((?=.*(great|dread))(?=.*(ancient|old))(?=.*\b(one|entity)\b))).*$/i,
	subname: "Great Old One Patron",
	subnameShort: "Great Old One",
	source: [["PHB24", 162]],
	features: {
		"subclassfeature3": {
			name: "Awakened Mind",
			source: [["PHB24", 162]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc(
					"As a Bonus Action, I can choose one creature that I can see within 30 ft. While we are within Charisma modifier miles (min 1) we can telepathically communicate in a language we both know. This lasts for " + n + " minutes (Warlock level) or until I use this feature again."
				);
			}),
			additional: levels.map(function (n) {
				return n + " minutes";
			}),
			action: [["bonus action", ""]],
		},
		"subclassfeature3.1": {
			name: "Psychic Spells",
			source: [["PHB24", 163]],
			minlevel: 3,
			description: desc([
				"When I cast a Warlock spell that deals damage, I can change its damage type to Psychic.",
				"I don't need Verbal or Somatic components to cast Enchantment and Illusion Warlock spells.",
			]),
			spellcastingExtra: ["detect thoughts", "dissonant whispers", "phantasmal force", "tasha's hideous laughter", "clairvoyance", "hunger of hadar", "confusion", "summon aberration", "modify memory", "telekinesis"],
			spellcastingExtraApplyNonconform: true,
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName) {
						if (spName.indexOf("warlock") !== -1 && (spellObj.school === "Illus" || spellObj.school === "Ench")) {
							var newComponents = spellObj.components.replace(/,?[VS],?/g, "");
							if (newComponents !== spellObj.components) {
								spellObj.components = newComponents;
								return true;
							}
						}
					},
					"I can cast Enchantment and Illusion Warlock spells without Verbal or Somatic components.",
				],
			},
		},
		"subclassfeature6": {
			name: "Clairvoyant Combatant",
			source: [["PHB24", 163]],
			minlevel: 6,
			description: desc(
				"When I use Awakened Mind on a creature, I can have them make a Wisdom save or they have Disadvantage on attack rolls against me and I have Advantage on attack rolls against them while bonded. I can expend a Pact Magic spell slot (PSS) to restore use of this feature."
			),
			usages: 1,
			recovery: "Short Rest",
			altResource: "PSS",
		},
		"subclassfeature10": {
			name: "Eldritch Hex",
			source: [["PHB24", 163]],
			minlevel: 10,
			description: desc("I always have *Hex* prepared and it also imposes Disadvantage on saves of the chosen ability."),
			spellcastingBonus: [{
				name: "Eldritch Hex",
				spells: ["hex"],
				selection: ["hex"],
				firstCol: "markedbox",
			}],
			spellChanges: {
				"hex": {
					description: "1 crea +1d6 Necro. dmg my atks, Dis 1 abi chks/saves; if 0HP: Bns change crea; SL2: 4h, 3: 8h; 5: 24h",
					descriptionShorter: "1 crea +1d6 Necro. dmg my atks, Dis 1 abi chks/saves; 0HP: Bns change; SL2:4h, 3:8h; 5:24h",
					changes: "My Eldritch Hex class feature causes *Hex* to also impose Disadvantage on the ability that I chose.",
				},
			},
		},
		"subclassfeature10.1": {
			name: "Thought Shield",
			source: [["PHB24", 163]],
			minlevel: 10,
			description: desc([
				"My thoughts can't be read by telepathy or other means unless I allow it.",
				"I have Resistance to Psychic damage, and whenever a creature deals Psychic damage to me, that creature takes the same amount of damage that I took.",
			]),
			dmgres: ["Psychic"],
		},
		"subclassfeature14": {
			name: "Create Thrall",
			source: [["PHB24", 163]],
			minlevel: 14,
			description: levels.map(function (n) {
				return desc([
					"When I cast *Summon Aberration*, I can modify it so that it doesn't require Concentration.",
					"When I do, the spell's duration becomes 1 minute and the summoned creature gains a number of Temporary Hit Points equal to " + n + " (Warlock level) plus my Charisma modifier.",
					"In addition, when the Aberration hits a creature under the effects of my *Hex* for the first time on a turn, they also deal the *Hex* bonus damage as Psychic damage.",
				]);
			}),
			additional: levels.map(function (n) {
				return n + " + Cha mod Temp HP";
			}),
			spellcastingBonus: [{
				name: "Create Thrall",
				spells: ["summon aberration"],
				selection: ["summon aberration"],
				firstCol: "oncelr", // trick the sheet into keeping this as a duplicate
			}],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spName === "warlock" && spellKey === "summon aberration") {
							spellObj.firstCol = CurrentSpells[spName].typeList === 4 ? "markedbox" : "";
							if (isDuplicate) { // Second line
								spellObj.name = "Summon Aber. Thrall";
								spellObj.duration = "1 min";
								if (CurrentCasters.amendSpDescr) {
									var lvl = classes.known.warlock ? classes.known.warlock.level : classes.totallevel;
									var cha = Number(What("Cha Mod"));
									spellObj.description = "As Summon Aberration, but with " + (lvl + cha) + " Temp HP (CL+Cha), benefits from Hex; see Create Thrall (400gp)";
								} else {
									spellObj.description = "As Summon Aberration, but with CL+Cha mod Temp HP, benefits from Hex; see Create Thrall (400gp)";
								}
								return true;
							}
						}
					},
					"I can cast Summon Aberration in a way that it doesn't require concentration, but then it lasts for 1 minute, the summon has extra Temporary Hit Points, and it benefits from the Hex bonus damage as Psychic damage.",
				],
			},
		},
	},
}, true);

// Wizard Subclasses
AddSubClass("wizard", "abjurer", {
	regExpSearch: /abjuration|abjurer/i,
	subname: "Abjurer",
	fullname: "Abjurer",
	source: [["PHB24", 172]],
	features: {
		"subclassfeature3": {
			name: "Abjuration Savant",
			source: [["PHB24", 172]],
			minlevel: 3,
			description: desc(
				"I add two Wizard Abjuration spells, up to level 2, to my spellbook. Whenever I gain access to a new level of spell slots in this class, I can add one Wizard Abjuration spell to my spellbook."
			),
		},
		"subclassfeature3.1": {
			name: "Arcane Ward",
			source: [["PHB24", 172]],
			minlevel: 3,
			description: desc([
				"Once per Long Rest when I cast an Abjuration spell with a spell slot, I can create a ward that lasts until my next Long Rest. Whenever I take damage, the ward takes the damage instead. If I have any Resistances or Vulnerabilities, those are applied before reducing the HP of the ward. If the damage reduces the ward to 0 HP, I take any remaining damage.",
				"While the ward has 0 HP, it can't absorb damage, but its magic remains active.",
				"(\u2738) When I cast an Abjuration spell with a spell slot while the ward is active, it regains HP equal to " + (typePF ? "twice" : "2\xD7") + " the spell slot level. I can also do this by expending a spell slot as a Bonus Action.",
			]),
			action: [["bonus action", " (regain ward HP)"]],
			additional: levels.map(function (n) {
				return "Ward max HP: " + n * 2 + " + Int mod";
			}),
			extraLimitedFeatures: [{
				name: "Arcane Ward Hit Points",
				usages: "Twice Wizard level + Intelligence modifier",
				usagescalc: "event.value = (classes.known.wizard ? classes.known.wizard.level * 2 : 0) + Number(What('Int Mod'));",
				recovery: "Long Rest",
				altResource: "\u2738",
			}],
		},
		"subclassfeature6": {
			name: "Projected Ward",
			source: [["PHB24", 172]],
			minlevel: 6,
			description: desc(
				"As a Reaction when a creature in 30 ft takes damage, I can cause my Arcane Ward to absorb the damage, after applying their Resistances and Vulnerabilities. If the damage reduces the ward to 0 HP, the creature takes any excess damage."
			),
			action: [["reaction", ""]],
		},
		"subclassfeature10": {
			name: "Spell Breaker",
			source: [["PHB24", 173]],
			minlevel: 10,
			description: desc(
				"I always have *Counterspell* and *Dispel Magic* prepared. I can cast *Dispel Magic* as a Bonus Action and add my Proficiency Bonus to its ability check. When I cast either spell with a spell slot, that slot isn't expended if the spell fails to stop a spell."
			),
			spellcastingBonus: [{
				name: "Spell Breaker",
				spells: ["counterspell", "dispel magic"],
				selection: ["counterspell", "dispel magic"],
				firstCol: "markedbox",
				times: 2,
			}],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName) {
						if (spellKey === "dispel magic") {
							var newDesr = applySpellcastingAbility(spellObj, CurrentSpells[spName]);
							if (newDesr) spellObj.description = newDesr;
							var profB = Number(How("Proficiency Bonus"));
							spellObj.time = "Bns";
							spellObj.description = spellObj.description.replace("check DC", "check with +" + profB + " (PB) DC");
						};
					},
					"My Spell Breaker class feature allows me to cast *Dispel Magic* as a Bonus Action and add my Proficiency Bonus to its ability check. This is reflected in the short description by removing the Proficiency Bonus from the base 10 of the DC.",
				],
			},
		},
		"subclassfeature14": {
			name: "Spell Resistance",
			source: [["PHB24", 173]],
			minlevel: 14,
			description: desc("I have Advantage on saves against spells, and have Resistance to the damage of spells."),
			dmgres: ["Damage from spells"],
			savetxt: { adv_vs: ["spells"] },
		},
	},
}, true);
AddSubClass("wizard", "diviner", {
	regExpSearch: /divination|diviner|divinator/i,
	subname: "Diviner",
	fullname: "Diviner",
	source: [["PHB24", 173]],
	features: {
		"subclassfeature3": {
			name: "Divination Savant",
			source: [["PHB24", 173]],
			minlevel: 3,
			description: desc(
				"I add two Wizard Divination spells, up to level 2, to my spellbook. Whenever I gain access to a new level of spell slots in this class, I can add one Wizard Divination spell to my spellbook."
			),
		},
		"subclassfeature3.1": { // includes Greater Portent
			name: "Portent",
			source: [["PHB24", 173]],
			minlevel: 3,
			description: levels.map(function (n) {
				var portentCount = n < 14 ? "two" : "three";
				return desc([
					"When I finish a Long Rest, I roll " + portentCount + " d20s and record the numbers rolled. I can replace any D20 Test made by me or by a creature that I can see with one of these foretelling rolls.",
					"I must choose to do so before the roll, and can replace a roll in this way only once per turn.",
					"Each foretelling roll can be used only once and is lost if not used before I finish a Long Rest.",
				]);
			}),
			usages: levels.map(function (n) {
				return n < 3 ? "" : (n < 14 ? 2 : 3) + "d20 per ";
			}),
			recovery: "Long Rest",
		},
		"subclassfeature6": {
			name: "Expert Divination",
			source: [["PHB24", 173]],
			minlevel: 6,
			description: desc(
				"When I cast a Divination spell using a level 2+ spell slot, I regain one expended spell slot of a level lower than the slot used for the spell and can't be higher than level 5."
			),
		},
		"subclassfeature10": {
			name: "The Third Eye",
			source: [["PHB24", 173]],
			minlevel: 10,
			description: desc([
				"As a Bonus Action, I can choose one of the following benefits, which lasts until I start a Short or Long Rest.",
				" \u2022 ***Darkvision***. I gain Darkvision with a range of 120 ft.",
				" \u2022 ***Greater Comprehension***. I can read any language.",
				" \u2022 ***See Invisibility***. I can cast *See Invisibility* without expending a spell slot.",
			]),
			usages: 1,
			recovery: "Short Rest",
		},
		"subclassfeature14": {
			name: "Greater Portent",
			source: [["PHB24", 173]],
			minlevel: 14,
			description: " [improves Portent]",
		},
	},
}, true);
AddSubClass("wizard", "illusionist", {
	regExpSearch: /illusion|illusionist|illusionary/i,
	subname: "Illusionist",
	fullname: "Illusionist",
	source: [["PHB24", 175]],
	features: {
		"subclassfeature3": {
			name: "Illusion Savant",
			source: [["PHB24", 175]],
			minlevel: 3,
			description: desc(
				"I add two Wizard Illusion spells, up to level 2, to my spellbook. Whenever I gain access to a new level of spell slots in this class, I can add one Wizard Illusion spell to my spellbook."
			),
		},
		"subclassfeature3.1": {
			name: "Improved Illusions",
			source: [["PHB24", 175]],
			minlevel: 3,
			description: desc([
				"I can cast Illusion spells without providing Verbal components and Illusion spells with a range of 10 ft or more have their range increased by 60 ft.",
				"I know the *Minor Illusion* cantrip, can cast it as a Bonus Action, and can create both a sound and an image with a single casting of it.",
			]),
			spellcastingBonus: [{
				name: "Improved Illusions",
				spells: ["minor illusion"],
				selection: ["minor illusion"],
			}],
			spellChanges: {
				"minor illusion": {
					time: "Bns",
					description: "5-ft cube illusion includes visible and audible; Int(Investigation) check vs Spell DC; see book",
					changes: "My Improved Illusions class feature allows me to make both a sound and an image with a single casting and can cast it as a Bonus Action.",
				},
			},
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName) {
						var changed = false;
						// Stop if no wizard levels present or spell is not illusion
						if ( spellObj.school !== "Illus" ) return changed;
						// Add the +60 ft range
						var useRange = spellObj.rangeObject ? spellObj.rangeObject : spellObj.range;
						var stopFunction = function (sRange, nRangeFT) {
							return nRangeFT < 10 || sRange.indexOf("S:") !== -1;
						};
						spellObj.rangeObject = amendRangeObject( useRange, "improved illusions", "+60", stopFunction );
						// Only apply if something changed
						if ( spellObj.rangeObject && spellObj.rangeObject.result !== spellObj.range ) {
							spellObj.range = spellObj.rangeObject.result;
							changed = true;
						}
						// Remove verbal component, if any
						var newComponents = spellObj.components.replace(/V,?/g, "");
						if ( newComponents !== spellObj.components ) {
							spellObj.components = newComponents;
							changed = true;
						}
						return changed;
					},
					"I can cast Illusion spells without Verbal components and spells with a range of 10+ ft have their range increased by 60 ft.",
					700,
				],
			},
		},
		"subclassfeature6": {
			name: "Phantasmal Creatures",
			source: [["PHB24", 175]],
			minlevel: 6,
			description: desc(
				"I always have *Summon Beast* and *Summon Fey* prepared. When I cast either, I can change its school to Illusion, causing the summon to appear spectral and to have only halve its Hit Points. I can cast each spell as an Illusion once per Long Rest without expending a spell slot."
			),
			spellcastingExtra: ["summon beast", "summon fey"],
			spellcastingExtraApplyNonconform: true,
			spellcastingBonus: [{
				name: "Phantasmal Creatures",
				spells: ["summon beast", "summon fey"],
				selection: ["summon beast", "summon fey"],
				firstCol: "oncelr", // trick the sheet into keeping these as a duplicates
				times: 2,
			}],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spName !== "wizard" || (spellKey !== "summon beast" && spellKey !== "summon fey")) return;
						if (isDuplicate) {
							// Make the second entry the Illusion variant
							spellObj.description = spellObj.description.replace("obeys verbal commands; takes turn after mine", "has half HP; obeys commands; turn after mine");
							spellObj.school = "Illus";
							spellObj.firstCol = "oncelr+markedbox";
							return true;
						} else {
							// The regular version, which is always prepared
							spellObj.firstCol = "markedbox";
						}
					},
					"I always have Summon Beast and Summon Fey prepared and can cast them as an Illusion spell, but if I do so the summon appears spectral and only has half its Hit Points. I can cast each once per Long Rest without expending a spell slot as an Illusion spell.",
				],
			},
		},
		"subclassfeature10": {
			name: "Illusory Self",
			source: [["PHB24", 175]],
			minlevel: 10,
			description: desc(
				"As a Reaction when a creature hits me with an attack roll, I can summon an illusion to cause that attack to miss. I can expend a level 2+ spell slot (SS 2+) to restore use of this."
			),
			action: [["reaction", ""]],
			usages: 1,
			recovery: "Short Rest",
			altResource: "SS 2+",
		},
		"subclassfeature14": {
			name: "Illusory Reality",
			source: [["PHB24", 175]],
			minlevel: 14,
			description: desc(
				"As a Bonus Action, I can choose one inanimate, nonmagical object that is part of an illusion that I have cast using a spell slot and make it real for 1 minute. The object cannot deal damage or inflict any conditions."
			),
			action: [["bonus action", ""]],
		},
	},
}, true);


// Backgrounds and their corresponding Background Features (which grant the origin feats)
BackgroundList["artisan"] = {
	regExpSearch: /artisan/i,
	name: "Artisan",
	source: [["PHB24", 178]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Intelligence",
	skills: ["Investigation", "Persuasion"],
	toolProfs: [["An Artisan's Tools", 1]],
	gold: 32,
	equipleft: [
		["Artisan's tools (same as proficiency)", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Pouch", 2, 1],
	],
	feature: "Artisan",
	// from PHB'14 (Guild Artisan):
	traitsOriginName: "Guild Artisan",
	traitsSourceString: "PHB'14 133",
	trait: [
		"I believe that anything worth doing is worth doing right. I can't help it\u2015 I'm a perfectionist.",
		"I'm a snob who looks down on those who can't appreciate fine art.",
		"I always want to know how things work and what makes people tick.",
		"I'm full of witty aphorisms and have a proverb for every occasion.",
		"I'm rude to people who lack my commitment to hard work and fair play.",
		"I like to talk at length about my profession.",
		"I don't part with my money easily and will haggle tirelessly to get the best deal possible.",
		"I'm well known for my work, and I want to make sure everyone appreciates it. I'm always taken aback when people haven't heard of me.",
	],
	ideal: [
		"**Community**. It is the duty of all civilized people to strengthen the bonds of community and the security of civilization. (Lawful)",
		"**Generosity**. My talents were given to me so that I could use them to benefit the world. (Good)",
		"**Freedom**. Everyone should be free to pursue his or her own livelihood. (Chaotic)",
		"**Greed**. I'm only in it for the money. (Evil)",
		"**People**. I'm committed to the people I care about, not to ideals. (Neutral)",
		"**Aspiration**. I work hard to be the best there is at my craft. (Any)",
	],
	bond: [
		"The workshop where I learned my trade is the most important place in the world to me.",
		"I created a great work for someone, and then found them unworthy to receive it. I'm still looking for someone worthy.",
		"I owe my guild a great debt for forging me into the person I am today.",
		"I pursue wealth to secure someone's love.",
		"One day I will return to my guild and prove that I am the greatest artisan of them all.",
		"I will get revenge on the evil forces that destroyed my place of business and ruined my livelihood.",
	],
	flaw: [
		"I'll do anything to get my hands on something rare or priceless.",
		"I'm quick to assume that someone is trying to cheat me.",
		"No one must ever learn that I once stole money from guild coffers.",
		"I'm never satisfied with what I have\u2015 I always want more.",
		"I would kill to acquire a noble title.",
		"I'm horribly jealous of anyone who can outshine my handiwork. Everywhere I go, I'm surrounded by rivals.",
	],
	extra: [
		"Select a Artisan Business",
		"Alchemists and apothecaries",
		"Armorers, locksmiths, and finesmiths",
		"Brewers, distillers, and vintners",
		"Calligraphers, scribes, and scriveners",
		"Carpenters, roofers, and plasterers",
		"Cartographers, surveyors, and chart-makers",
		"Cobblers and shoemakers",
		"Cooks and bakers",
		"Glassblowers and glaziers",
		"Jewelers and gemcutters",
		"Leatherworkers, skinners, and tanners",
		"Masons and stonecutters",
		"Painters, limners, and sign-makers",
		"Potters and tile-makers",
		"Shipwrights and sailmakers",
		"Smiths and metal-forgers",
		"Tinkers, pewterers, and casters",
		"Wagon-makers and wheelwrights",
		"Weavers and dyers",
		"Woodcarvers, coopers, and bowyers",
	],
	lifestyle: "comfortable",
};
BackgroundFeatureList["artisan"] = {
	description: "I began mopping floors and scrubbing counters in an artisan's workshop for a few coppers per day as soon as I was strong enough to carry a bucket. When I was old enough to apprentice, I learned to create basic crafts of my own, as well as how to sweet talk the occasional demanding customer. My trade has also given me a keen eye for detail.",
	source: [["PHB24", 178]],
	featsAdd: ["Crafter"],
};
BackgroundList["charlatan"] = {
	regExpSearch: /charlatan/i,
	name: "Charlatan",
	source: [["PHB24", 179]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Charisma",
	skills: ["Deception", "Sleight of Hand"],
	toolProfs: [["Forgery Kit", "Dex"]],
	gold: 15,
	equipleft: [
		["Forgery kit", "", 5],
		["Costume", "", 4],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "Charlatan",
	// from PHB'14:
	traitsSourceString: "PHB'14 128",
	trait: [
		"I fall in and out of love easily, and am always pursuing someone.",
		"I have a joke for every occasion, especially occasions where humor is inappropriate.",
		"Flattery is my preferred trick for getting what I want.",
		"I'm a born gambler who can't resist taking a risk for a potential payoff.",
		"I lie about almost everything, even when there's no good reason to.",
		"Sarcasm and insults are my weapons of choice.",
		"I keep multiple holy symbols on me and invoke whatever deity might come in useful at any given moment.",
		"I pocket anything I see that might have some value.",
	],
	ideal: [
		"**Independence**. I am a free spirit \u2015 no one tells me what to do. (Chaotic)",
		"**Fairness**. I never target people who can't afford to lose a few coins. (Lawful)",
		"**Charity**. I distribute the money I acquire to the people who really need it. (Good)",
		"**Creativity**. I never run the same con twice. (Chaotic)",
		"**Friendship**. Material goods come and go. Bonds of friendship last forever. (Good)",
		"**Aspiration**. I'm determined to make something of myself. (Any)",
	],
	bond: [
		"I fleeced the wrong person and must work to ensure that this individual never crosses paths with me or those I care about.",
		"I owe everything to my mentor \u2015 a horrible person who's probably rotting in jail somewhere.",
		"Somewhere out there, I have a child who doesn't know me. I'm making the world better for him or her.",
		"I come from a noble family, and one day I'll reclaim my lands and title from those who stole them from me.",
		"A powerful person killed someone I love. Someday soon, I'll have my revenge.",
		"I swindled and ruined a person who didn't deserve it. I seek to atone for my misdeeds but might never be able to forgive myself.",
	],
	flaw: [
		"I can't resist a pretty face.",
		"I'm always in debt. I spend my ill-gotten gains on decadent luxuries faster than I bring them in.",
		"I'm convinced that no one could ever fool me the way I fool others.",
		"I'm too greedy for my own good. I can't resist taking a risk if there's money involved.",
		"I can't resist swindling people who are more powerful than me.",
		"I hate to admit it and will hate myself for it, but I'll run and preserve my own hide if the going gets tough.",
	],
	extra: [
		"Select a Favorite Scheme",
		"Cheat at games of chance",
		"Shave coins, forge documents",
		"User/manipulator",
		"Change identity",
		"Sleight-of-hand cons",
		"Sell junk as expensive necessities",
	],
	lifestyle: "comfortable",
};
BackgroundFeatureList["charlatan"] = {
	description: "Once I was old enough to order an ale, I soon had a favorite stool in every tavern within ten miles of where I was born. As I traveled the circuit from public house to watering hole, I learned to prey on unfortunates who were in the market for a comforting lie or two - perhaps a sham potion or forged ancestry records.",
	source: [["PHB24", 179]],
	featsAdd: ["Skilled"],
};
BackgroundList["entertainer"] = {
	regExpSearch: /(entertainer|actor|dancer|fire.?eater|jester|juggler|instrumentalist|poet|singer|storyteller|tumbler)/i,
	name: "Entertainer",
	source: [["PHB24", 180]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Charisma",
	skills: ["Acrobatics", "Performance"],
	toolProfs: [["A Musical Instrument", 1]],
	gold: 11,
	equipleft: [
		["Costume", 2, 1],
		["Mirror", "", 0.5],
		["Perfume", "", ""],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Musical instrument (same as proficiency)", "", 1],
	],
	feature: "Entertainer",
	// from PHB'14:
	traitsSourceString: "PHB'14 130",
	trait: [
		"I know a story relevant to almost every situation.",
		"Whenever I come to a new place, I collect local rumors and spread gossip.",
		"I'm a hopeless romantic, always searching for that 'special someone'.",
		"Nobody stays angry at me or around me for long, since I can defuse any amount of tension.",
		"I love a good insult, even one directed at me.",
		"I get bitter if I'm not the center of attention.",
		"I'll settle for nothing less than perfection.",
		"I change my mood or my mind as quickly as I change key in a song.",
	],
	ideal: [
		"**Beauty**. When I perform, I make the world better than it was. (Good)",
		"**Tradition**. The stories, legends, and songs of the past must never be forgotten, for they teach us who we are. (Lawful)",
		"**Creativity**. The world is in need of new ideas and bold action. (Chaotic)",
		"**Greed**. I'm only in it for the money and fame. [Evil]",
		"**People**. I like seeing the smiles on people's faces when I perform. That's all that matters. (Neutral)",
		"**Honesty**. Art should reflect the soul; it should come from within and reveal who we really are. (Any)",
	],
	bond: [
		"My instrument is my most treasured possession, and it reminds me of someone I love.",
		"Someone stole my precious instrument, and someday I'll get it back.",
		"I want to be famous, whatever it takes.",
		"I idolize a hero of the old tales and measure my deeds against that person's.",
		"I will do anything to prove myself superior to my hated rival.",
		"I would do anything for the other members of my old troupe.",
	],
	flaw: [
		"I'll do anything to win fame and renown.",
		"I'm a sucker for a pretty face.",
		"A scandal prevents me from ever going home again. That kind of trouble seems to follow me around.",
		"I once satirized a noble who still wants my head. It was a mistake that I will likely repeat.",
		"I have trouble keeping my true feelings hidden. My sharp tongue lands me in trouble.",
		"Despite my best efforts, I am unreliable to my friends.",
	],
	extra: [
		"Select an Entertainer Routine",
		"Actor",
		"Dancer",
		"Fire-eater",
		"Jester",
		"Juggler",
		"Instrumentalist",
		"Poet",
		"Singer",
		"Storyteller",
		"Tumbler",
	],
	lifestyle: "modest",
};
BackgroundFeatureList["entertainer"] = {
	description: "I spent much of my youth following roving fairs and carnivals, performing odd jobs for musicians and acrobats in exchange for lessons. I may have learned how to walk a tightrope, how to play a lute in a distinct style, or how to recite poetry with impeccable diction. To this day, I thrive on applause and long for the stage.",
	source: [["PHB24", 180]],
	featsAdd: ["Musician"],
};
BackgroundList["farmer"] = {
	regExpSearch: /farmer|folk hero/i,
	name: "Farmer",
	source: [["PHB24", 180]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Wisdom",
	skills: ["Animal Handling", "Nature"],
	toolProfs: [["Carpenter's Tools", "Str"]],
	gold: 30,
	equipleft: [
		["Carpenter's tools", "", 6],
		["Healer's kit", "", 3],
		["Iron pot", "", 10],
		["Shovel", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Sickle", "", 2],
	],
	equip1stPage: {
		weapons: ["Sickle"],
	},
	feature: "Farmer",
	// from PHB'14 (Folk Hero):
	traitsOriginName: "Folk Hero",
	traitsSourceString: "PHB'14 131",
	trait: [
		"I judge people by their actions, not their words.",
		"If someone is in trouble, I'm always ready to lend help.",
		"When I set my mind to something, I follow through no matter what gets in my way.",
		"I have a strong sense of fair play and always try to find the most equitable solution to arguments.",
		"I'm confident in my own abilities and do what I can to instill confidence in others.",
		"Thinking is for other people. I prefer action.",
		"I misuse long words in an attempt to sound smarter.",
		"I get bored easily. When am I going to get on with my destiny?",
	],
	ideal: [
		"**Respect**. People deserve to be treated with dignity and respect. (Good)",
		"**Fairness**. No one should get preferential treatment before the law, and no one is above the law. (Lawful)",
		"**Freedom**. Tyrants must not be allowed to oppress the people. (Chaotic)",
		"**Might**. If I become strong, I can take what I want\u2015 what I deserve. (Evil)",
		"**Sincerity**. There's no good in pretending to be something I'm not. (Neutral)",
		"**Destiny**. Nothing and no one can steer me away from my higher calling. (Any)",
	],
	bond: [
		"I have a family, but I have no idea where they are. One day, I hope to see them again.",
		"I worked the land, I love the land, and I will protect the land.",
		"A proud noble once gave me a horrible beating, and I will take my revenge on any bully I encounter.",
		"My tools are symbols of my past life, and I carry them so that I will never forget my roots.",
		"I protect those who cannot protect themselves.",
		"I wish my childhood sweetheart had come with me to pursue my destiny.",
	],
	flaw: [
		"The tyrant who rules my land will stop at nothing to see me killed.",
		"I'm convinced of the significance of my destiny, and blind to my shortcomings and the risk of failure.",
		"The people who knew me when I was young know my shameful secret, so I can never go home again.",
		"I have a weakness for the vices of the city, especially hard drink.",
		"Secretly, I believe that things would be better if I were a tyrant lording over the land.",
		"I have trouble trusting in my allies.",
	],
	extra: [
		"Select a Defining Event",
		"I stood up to a tyrant's agents",
		"I saved people during a natural disaster",
		"I stood alone against a terrible monster",
		"I stole from a corrupt merchant for the poor",
		"I led a militia to fight off an invading army",
		"I stole weapons from a tyrant to arm the people",
		"I trained peasantry to fight a tyrant with farm tools",
		"A decree was rescinded after I led a protest against it",
		"A magical creature gave me a blessing or insight",
		"I rose to leadership in a lord's army",
	],
	lifestyle: "modest",
};
BackgroundFeatureList["farmer"] = {
	description: "I grew up close to the land. Years tending animals and cultivating the earth rewarded me with patience and good health. I have a keen appreciation for nature's bounty alongside a healthy respect for nature's wrath.",
	source: [["PHB24", 180]],
	featsAdd: ["Tough"],
};
BackgroundList["guard"] = {
	regExpSearch: /guard/i,
	name: "Guard",
	source: [["PHB24", 181]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Wisdom",
	skills: ["Athletics", "Perception"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 12,
	equipleft: [
		["Gaming set (same as proficiency)", "", ""],
		["Hooded lantern", "", 2],
		["Manacles", "", 6],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Spear", "", 3],
		["Light crossbow", "", 5],
		["Crossbow bolt case, with:", "", 1],
		["- Crossbow bolts", 20, 0.075],
	],
	equip1stPage: {
		weapons: ["Spear", "Light Crossbow"],
		ammo: [["Bolts", 20]],
	},
	feature: "Guard",
};
BackgroundFeatureList["guard"] = {
	description: "My feet ache when I remember the countless hours I spent at my post in the tower. I was trained to keep one eye looking outside the wall watching for marauders sweeping from the nearby forest, and my other eye looking inside the wall searching for cut purses and troublemakers.",
	source: [["PHB24", 181]],
	featsAdd: ["Alert"],
};
BackgroundList["guide"] = {
	regExpSearch: /^(?!.*urban)(?=.*(guide|outlander|forester|trapper|homesteader|exile|outcast|bounty.?hunter|tribal nomad|hunter.?gatherer|tribal.?marauder)).*$/i,
	name: "Guide",
	source: [["PHB24", 181]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Wisdom",
	skills: ["Stealth", "Survival"],
	toolProfs: [["Cartographer's Tools", "Wis"]],
	gold: 3,
	equipleft: [
		["Bedroll", "", 7],
		["Cartographer's tools", "", 6],
		["Two-person tent", "", 20],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Shortbow", "", 2],
		["Quiver, with:", "", 1],
		["- Arrows", 20, 0.05],
	],
	equip1stPage: {
		weapons: ["Shortbow"],
		ammo: [["Arrows", 20]],
	},
	feature: "Guide",
	// from PHB'14 (Outlander):
	traitsOriginName: "Outlander",
	traitsSourceString: "PHB'14 137",
	trait: [
		"I'm driven by a wanderlust that led me away from home.",
		"I watch over my friends as if they were a litter of newborn pups.",
		"I once ran twenty-five miles without stopping to warn to my clan of an approaching orc horde. I'd do it again if I had to.",
		"I have a lesson for every situation, drawn from observing nature.",
		"I place no stock in wealthy or well-mannered folk. Money and manners won't save you from a hungry owlbear.",
		"I'm always picking things up, absently fiddling with them, and sometimes accidentally breaking them.",
		"I feel far more comfortable around animals than people.",
		"I was, in fact, raised by wolves.",
	],
	ideal: [
		"**Change**. Life is like the seasons, in constant change, and we must change with it. (Chaotic)",
		"**Greater Good**. It is each person's responsibility to make the most happiness for the whole tribe. (Good)",
		"**Honor**. If I dishonor myself, I dishonor my whole clan. (Lawful)",
		"**Might**. The strongest are meant to rule. (Evil)",
		"**Nature**. The natural world is more important than all the constructs of civilization. (Neutral)",
		"**Glory**. I must earn glory in battle, for myself and my clan. (Any)",
	],
	bond: [
		"My family, clan, or tribe is the most important thing in my life, even when they are far from me.",
		"An injury to the unspoiled wilderness of my home is an injury to me.",
		"I will bring terrible wrath down on the evildoers who destroyed my homeland.",
		"I am the last of my tribe, and it is up to me to ensure their names enter legend.",
		"I suffer awful visions of a coming disaster and will do anything to prevent it.",
		"It is my duty to provide children to sustain my tribe.",
	],
	flaw: [
		"I am too enamored of ale, wine, and other intoxicants.",
		"There's no room for caution in a life lived to the fullest.",
		"I remember every insult I've received and nurse a silent resentment toward anyone who's ever wronged me.",
		"I am slow to trust members of other races, tribes, and societies.",
		"Violence is my answer to almost any challenge.",
		"Don't expect me to save those who can't save themselves. It is nature's way that the strong thrive and the weak perish.",
	],
	extra: ["Select an Origin",
		"Forester",
		"Trapper",
		"Homesteader",
		"Guide",
		"Exile or outcast",
		"Bounty hunter",
		"Pilgrim",
		"Tribal nomad",
		"Hunter-gatherer",
		"Tribal marauder",
	],
	lifestyle: "poor",
};
BackgroundFeatureList["guide"] = {
	description: "I came of age outdoors, far from settled lands. My home was anywhere I chose to spread my bedroll. The wilderness has wonders like strange monsters, pristine forests, streams, overgrown ruins, and I learned to fend for myself as I explored them. From time to time, I guided nature priests who taught me the fundamentals of using the magic of the wild.",
	source: [["PHB24", 181]],
	featsAdd: [{ key: "magic initiate", choice: "druid" }],
};
BackgroundList["hermit"] = {
	regExpSearch: /hermit/i,
	name: "Hermit",
	source: [["PHB24", 182]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Wisdom, and Charisma",
	skills: ["Medicine", "Religion"],
	toolProfs: [["Herbalism Kit", "Int"]],
	gold: 16,
	equipleft: [
		["Bedroll", "", 7],
		["Book (philosophy)", "", 5],
		["Herbalism kit", "", 3],
		["Lamp", "", 1],
		["Oil, flasks of", 3, 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Quarterstaff", "", 4],
	],
	equip1stPage: {
		weapons: ["Quarterstaff"],
	},
	feature: "Hermit",
	// from PHB'14:
	traitsSourceString: "PHB'14 134",
	trait: [
		"I've been isolated for so long that I rarely speak, preferring gestures and the occasional grunt.",
		"I am utterly serene, even in the face of disaster.",
		"The leader of my community had something wise to say on every topic, and I am eager to share that wisdom.",
		"I feel tremendous empathy for all who suffer.",
		"I'm oblivious to etiquette and social expectations.",
		"I connect everything that happens to me to a grand, cosmic plan.",
		"I often get lost in my own thoughts and contemplation, becoming oblivious to my surroundings.",
		"I am working on a grand philosophical theory and love sharing my ideas.",
	],
	ideal: [
		"**Greater Good**. My gifts are meant to be shared with all, not used for my own benefit. (Good)",
		"**Logic**. Emotions must not cloud our sense of what is right and true, or our logical thinking. (Lawful)",
		"**Free Thinking**. Inquiry and curiosity are the pillars of progress. (Chaotic)",
		"**Power**. Solitude and contemplation are paths toward mystical or magical power. (Evil)",
		"**Live and Let Live**. Meddling in the affairs of others only causes trouble. (Neutral)",
		"**Self-Knowledge**. If you know yourself, there's nothing left to know. (Any)",
	],
	bond: [
		"Nothing is more important than the other members of my hermitage, order, or association.",
		"I entered seclusion to hide from the ones who might still be hunting me. I must someday confront them.",
		"I'm still seeking the enlightenment I pursued in my seclusion, and it still eludes me.",
		"I entered seclusion because I loved someone I could not have.",
		"Should my discovery come to light, it could bring ruin to the world.",
		"My isolation gave me great insight into a great evil that only I can destroy.",
	],
	flaw: [
		"Now that I've returned to the world, I enjoy its delights a little too much.",
		"I harbor dark, bloodthirsty thoughts that my isolation and meditation failed to quell.",
		"I am dogmatic in my thoughts and philosophy.",
		"I let my need to win arguments overshadow friendships and harmony.",
		"I'd risk too much to uncover a lost bit of knowledge.",
		"I like keeping secrets and won't share them with anyone.",
	],
	extra: [
		"Select a Life of Seclusion",
		"Searching for spiritual enlightenment",
		"Living in accordance with a religious order",
		"Exiled for a crime I didn't commit",
		"Retreated from society after a life-altering event",
		"Worked on my art, literature, music, or manifesto",
		"Commune with nature, far from civilization",
		"Caretaker of an ancient ruin or relic",
		"Pilgrim in search of a thing of spiritual significance",
	],
	lifestyle: "poor",
};
BackgroundFeatureList["hermit"] = {
	description: "I spent my early years secluded in a hut or monastery located well beyond the outskirts of the nearest settlement. In those days, my only companions were the creatures of the forest and those who would occasionally visit to bring news of the outside world and supplies. The solitude allowed me to spend many hours pondering the mysteries of creation.",
	source: [["PHB24", 182]],
	featsAdd: ["Healer"],
};
BackgroundList["merchant"] = {
	regExpSearch: /merchant/i,
	name: "Merchant",
	source: [["PHB24", 182]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Charisma",
	skills: ["Animal Handling", "Persuasion"],
	toolProfs: [["Navigator's Tools", "Wis"]],
	gold: 22,
	equipleft: [
		["Navigator's tools", "", 2],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Pouch", 2, 1],
	],
	feature: "Merchant",
	// from PHB'14 (Guild Merchant variant for the Guild Artisan):
	traitsOriginName: "Guild Merchant",
	traitsSourceString: "PHB'14 133",
	extra: [
		"Select a Business",
		"Trader",
		"Caravan master",
		"Shopkeeper",
	],
	lifestyle: "comfortable",
};
BackgroundFeatureList["merchant"] = {
	description: "I was apprenticed to a trader, caravan master, or shopkeeper, learning the fundamentals of commerce. I traveled broadly and earned a living by buying and selling raw materials artisans need to practice their craft, or their finished works. I transported goods from one place to another or bought them from traveling traders and sold them in my own shop.",
	source: [["PHB24", 182]],
	featsAdd: ["Lucky"],
};
BackgroundList["noble"] = {
	regExpSearch: /^(?!.*(waterdhavian|waterdeep|knight))(?=.*noble).*$/i,
	name: "Noble",
	source: [["PHB24", 183]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Charisma",
	skills: ["History", "Persuasion"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 25,
	equipleft: [
		["Gaming set (same as proficiency)", "", ""],
		["Perfume", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "Noble",
	// from PHB'14:
	traitsSourceString: "PHB'14 135",
	trait: [
		"My eloquent flattery makes everyone I talk to feel like the most wonderful and important person in the world.",
		"The common folk love me for my kindness and generosity.",
		"No one could doubt by looking at my regal bearing that I am a cut above the unwashed masses.",
		"I take great pains to always look my best and follow the latest fashions.",
		"I don't like to get my hands dirty, and I won't be caught dead in unsuitable accommodations.",
		"Despite my noble birth, I do not place myself above other folk. We all have the same blood.",
		"My favor, once lost, is lost forever.",
		"If you do me an injury, I will crush you, ruin your name, and salt your fields.",
	],
	ideal: [
		"**Respect**. Respect is due to me because of my position, but all people regardless of station deserve to be treated with dignity. (Good)",
		"**Responsibility**. It is my duty to respect the authority of those above me, just as those below me must respect mine. (Lawful)",
		"**Independence**. I must prove that I can handle myself without the coddling of my family. (Chaotic)",
		"**Power**. If I can attain more power, no one will tell me what to do. (Evil)",
		"**Family**. Blood runs thicker than water. (Any)",
		"**Noble Obligation**. It is my duty to protect and care for the people beneath me. (Good)",
	],
	bond: [
		"I will face any challenge to win the approval of my family.",
		"My house's alliance with another noble family must be sustained at all costs.",
		"Nothing is more important than the other members of my family.",
		"I am in love with the heir of a family that my family despises.",
		"My loyalty to my sovereign is unwavering.",
		"The common folk must see me as a hero of the people.",
	],
	flaw: [
		"I secretly believe that everyone is beneath me.",
		"I hide a truly scandalous secret that could ruin my family forever.",
		"I too often hear veiled insults and threats in every word addressed to me, and I'm quick to anger.",
		"I have an insatiable desire for carnal pleasures.",
		"In fact, the world does revolve around me.",
		"By my words and actions, I often bring shame to my family.",
	],
	lifestyle: "wealthy",
};
BackgroundFeatureList["noble"] = {
	description: "I was raised in a castle, surrounded by wealth, power, and privilege. My family of minor aristocrats ensured that I received a first-class education, some of which I appreciated and some of which I resented. My time in the castle, especially the many hours I spent observing my family at court, also taught me a great deal about leadership.",
	source: [["PHB24", 183]],
	featsAdd: ["Skilled"],
};
BackgroundList["sailor"] = {
	regExpSearch: /sailor/i,
	name: "Sailor",
	source: [["PHB24", 184]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Wisdom",
	skills: ["Acrobatics", "Perception"],
	toolProfs: [["Navigator's Tools", "Wis"]],
	gold: 20,
	equipleft: [
		["Navigator's tools", "", 2],
		["Rope", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
	],
	equip1stPage: {
		weapons: ["Dagger"],
	},
	feature: "Sailor",
	// from PHB'14:
	traitsSourceString: "PHB'14 139",
	trait: [
		"My friends know they can rely on me, no matter what.",
		"I work hard so that I can play hard when the work is done.",
		"I enjoy sailing into new ports and making new friends over a flagon of ale.",
		"I stretch the truth for the sake of a good story.",
		"To me, a tavern brawl is a nice way to get to know a new city.",
		"I never pass up a friendly wager.",
		"My language is as foul as an otyugh nest.",
		"I like a job well done, especially if I can convince someone else to do it.",
	],
	ideal: [
		"**Respect**. The thing that keeps a ship together is mutual respect between captain and crew. (Good)",
		"**Fairness**. We all do the work, so we all share in the rewards. (Lawful)",
		"**Freedom**. The sea is freedom\u2015 the freedom to go anywhere and do anything. (Chaotic)",
		"**Mastery**. I'm a predator, and the other ships on the sea are my prey. (Evil)",
		"**People**. I'm committed to my crewmates, not to ideals. (Neutral)",
		"**Aspiration**. Someday I'll own my own ship and chart my own destiny. (Any)",
	],
	bond: [
		"I'm loyal to my captain first, everything else second.",
		"The ship is most important\u2015 crewmates and captains come and go.",
		"I'll always remember my first ship.",
		"In a harbor town, I have a paramour whose eyes nearly stole me from the sea.",
		"I was cheated out of my fair share of the profits, and I want to get my due.",
		"Ruthless pirates murdered my captain and crewmates, plundered our ship, and left me to die. Vengeance will be mine.",
	],
	flaw: [
		"I follow orders, even if I think they're wrong.",
		"I'll say anything to avoid having to do extra work.",
		"Once someone questions my courage, I never back down no matter how dangerous the situation.",
		"Once I start drinking, it's hard for me to stop.",
		"I can't help but pocket loose coins and other trinkets I come across.",
		"My pride will probably lead to my destruction.",
	],
	lifestyle: "modest",
};
BackgroundFeatureList["sailor"] = {
	description: "I lived as a seafarer, wind at my back and decks swaying beneath my feet. I've perched on bar stools in more ports of call than I can remember, faced mighty storms, and swapped stories with folk who live beneath the waves.",
	source: [["PHB24", 184]],
	featsAdd: ["Tavern Brawler"],
};
BackgroundList["scribe"] = {
	regExpSearch: /scribe/i,
	name: "Scribe",
	source: [["PHB24", 184]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Wisdom",
	skills: ["Investigation", "Perception"],
	toolProfs: [["Calligrapher's Supplies", "Dex"]],
	gold: 23,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Lamp", "", 1],
		["Oil, flasks of", 3, 1],
		["Parchment, sheets of", 12, ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "Scribe",
};
BackgroundFeatureList["scribe"] = {
	description: "I spent formative years in a scriptorium, monastery, or government agency, where I learned to write with a clear hand and produce finely written texts. Perhaps I scribed government documents, or copied tomes, or perhaps I've written poetry, prose, or scholarly research. I have an attention to detail, helping me avoid mistakes in that I copy or create.",
	source: [["PHB24", 184]],
	featsAdd: ["Skilled"],
};
BackgroundList["wayfarer"] = {
	regExpSearch: /wayfarer|urchin/i,
	name: "Wayfarer",
	source: [["PHB24", 185]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Insight", "Stealth"],
	toolProfs: [["Thieves' Tools", "Dex"]],
	gold: 16,
	equipleft: [
		["Bedroll", "", 7],
		["Gaming set (choose one)", "", ""],
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Pouch", 2, 1],
		["Dagger", 2, 1],
	],
	equip1stPage: {
		weapons: ["Dagger", "Dagger (off-hand)"],
	},
	feature: "Wayfarer",
	// from PHB'14 (Urchin):
	traitsOriginName: "Urchin",
	traitsSourceString: "PHB'14 141",
	trait: [
		"I keep scraps of food and trinkets hidden away in my pockets.",
		"I ask questions all the time.",
		"I like to squeeze into compact places where nobody can harm me.",
		"I sleep with my back to solid surface, with all that I own embraced tightly in my arms.",
		"I have bad manners and eat like a pig.",
		"I expect that anybody who's nice to me is hiding malicious intent.",
		"I eschew bathing.",
		"I say, without reserve, what other people are implying or masking.",
	],
	ideal: [
		"**Respect**. Everybody, no matter their riches, deserves respect. (Good)",
		"**Community**. We have to take look out for each other, because nobody else will do it for us. (Lawful)",
		"**Change**. The low rise up, and the high and mighty come down. Change is natural. (Chaotic)",
		"**Retribution**. The rich need to be shown how it is to live and die in the poor quarters. (Evil)",
		"**People**. I help those who help me\u2015 that is what lets us stay alive. (Neutral)",
		"**Aspiration**. I'm going to prove that I'm worthy of a better life. (Any)",
	],
	bond: [
		"My town or city is my home, and I'll battle those that threaten it.",
		"I'm the benefactor of an orphanage so others may be kept from enduring what I was forced to endure.",
		"I owe my life to another urchin who taught me the ways of living in the gutters.",
		"I owe a debt I can never repay to the person who showed me sympathy.",
		"I got away from my life of poverty by robbing an influential person, and I'm wanted for it.",
		"No one else should have to suffer the difficulties I've been through.",
	],
	flaw: [
		"I will run away from a fight if I'm outnumbered.",
		"A gold piece already has a lot of value to me, and I'll do just about anything for more of it.",
		"I will never completely trust another. I only trust myself.",
		"I would rather use an unfair advantage than fight honorably.",
		"It's not theft if I have more use for it than someone else.",
		"People who are incapable of taking care of themselves get what they deserve.",
	],
	lifestyle: "modest",
};
BackgroundFeatureList["wayfarer"] = {
	description: "I grew up on the streets surrounded by similarly ill-fated castoffs, a few of them friends and a few of them rivals. I slept where I could and did odd jobs for food. At times, when the hunger became unbearable, I resorted to theft. Still, I never lost my pride and never abandoned hope. Fate is not yet finished with me.",
	source: [["PHB24", 185]],
	featsAdd: ["Lucky"],
};

// Species
RaceList["aasimar"] = {
	regExpSearch: /^((?=.*aasimar)|((?=.*planetouched)(?=.*(celestial|angel)))).*$/i,
	name: "Aasimar",
	source: [["PHB24", 186]],
	plural: "Aasimar",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	dmgres: ["Necrotic", "Radiant"],
	spellcastingAbility: 6,
	spellcastingBonus: [{
		name: "Light Bearer",
		spells: ["light"],
		selection: ["light"],
	}],
	features: {
		"healing hands": {
			name: "Healing Hands",
			source: [["PHB24", 186]],
			minlevel: 1,
			usages: 1,
			recovery: "Long Rest",
			action: [["action", ""]],
			additional: ProficiencyBonusList.map(function (n) { return n + "d4 healing"; }),
		},
		"celestial revelation": {
			name: "Celestial Revelation",
			source: [["PHB24", 186]],
			minlevel: 3,
			usages: 1,
			recovery: "Long Rest",
			additional: ProficiencyBonusList.map(function (n) { return "+" + n + " damage"; }),
			action: [["bonus action", ""]],
			toNotesPage: [{
				name: "Celestial Revelation",
				note: [
					"As a Bonus Action once per Long Rest, I can transform using one of the options below (choose the option each time). This lasts for 1 min or until I end it (no action).",
					"While transformed, once on each of my turns when I deal damage with an attack or spell, I can deal my Proficiency Bonus in extra damage to one target. This extra damage's type is Necrotic for Necrotic Shroud, or Radiant for Heavenly Wings and Inner Radiance.",
					" \u2022 **Heavenly Wings**. Two spectral wings sprout from my back temporarily. Until the transformation ends, I have a Fly Speed equal to my Speed.",
					"While transformed like this, the extra damage on attacks/spells mentioned above is Radiant.",
					" \u2022 **Inner Radiance**. Searing light temporarily radiates from my eyes and mouth. For the duration, I shed Bright Light in a 10-ft radius and Dim Light for an additional 10 ft, and at the end of each of my turns, each creature within 10 ft of me takes Radiant damage equal to my Proficiency Bonus",
					"While transformed like this, the extra damage on attacks/spells mentioned above is Radiant.",
					" \u2022 **Necrotic Shroud**. My eyes briefly become pools of darkness, and flightless wings sprout from my back temporarily. Creatures other than my allies within 10 ft of me must succeed on a Charisma saving throw (DC 8 + Cha mod + Prof Bonus) or have the Frightened condition until the end of my next turn.",
					"While transformed like this, the extra damage on attacks/spells mentioned above is Necrotic.",
				],
				additional: "1\xD7 per Long Rest",
			}],
		},
	},
	trait: [
		"**Aasimar**",
		"##\u25C6 Healing Hands##. As a Magic action once per Long Rest, I can touch a creature and restore HP to it for a number of d4s equal to my Proficiency Bonus.",
		"##\u25C6 Light Bearer##. I know the *Light* cantrip. Charisma is my spellcasting ability for it.",
		"##\u25C6 Celestial Revelation## (level 3). As a Bonus Action once per Long Rest, I can transform for 1 min or until I end it (no action). Once on each of my turns while transformed, I can deal my Prof Bonus in extra damage. I choose how I transform each time. See Notes page.",
	],
	// from VGM:
	age: " reach adulthood in their late teens and live around 160 years",
	height: " are about 2-4 ft (small) or 4-7 ft (medium) tall (4'8\" + 2d10\")",
	weight: " weigh around 165 lb (110 + 2d10 \xD7 2d4 lb)",
	heightMetric: " are about 60-120 cm (small) or 150-210 cm (medium) tall (145 + 5d10 cm)",
	weightMetric: " weigh around 75 kg (50 + 5d10 \xD7 4d4 / 10 kg)",
};

// Origin feats
FeatsList["crafter"] = {
	name: "Crafter",
	source: [["PHB24", 200]],
	type: "origin",
	description: "I received a 20% discount on nonmagical items. I'm proficient with three Artisan's Tools of choice from the Fast Crafting table. Fast Crafting. I can craft one item from that table during a Long Rest, which lasts until I finish another Long Rest. I need to have the associated tools and proficiency to do this. [See Notes page]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Tool Proficiency***. You gain proficiency with three different Artisan's Tools of your choice from the Fast Crafting table.",
		"***Discount***. Whenever you buy a nonmagical item, you receive a 20 percent discount on it.",
		"***Fast Crafting***. When you finish a Long Rest, you can craft one piece of gear from the Fast Crafting table, provided you have the Artisan's Tools associated with that item and have proficiency with those tools. The item lasts until you finish another Long Rest, at which point the item falls apart.",
		[
			["Artisan's Tools", "Crafted Gear"],
			["Carpenter's Tools", "Ladder, Torch"],
			["Leatherworker's Tools", "Crossbow Bolt Case, Map or Scroll Case, Pouch"],
			["Mason's Tools", "Block and Tackle"],
			["Potter's Tools", "Jug, Lamp"],
			["Smith's Tools", "Ball Bearings, Bucket, Caltrops, Grappling Hook, Iron Pot"],
			["Tinker's Tools", "Bell, Shovel, Tinderbox"],
			["Weaver's Tools", "Basket, Rope, Net, Tent"],
			["Woodcarver's Tools", "Club, Greatclub, Quarterstaff"],
		],
	],
	toolProfs: [["An Artisan's Tools", 3]],
	toNotesPage: [
		{
			name: "Fast Crafting",
			note: [
				"When I finish a Long Rest, I can craft one piece of gear from the table below, provided I have the Artisan's Tools associated with that item and have proficiency with those tools. The item lasts until I finish another Long Rest, at which point the item falls apart.",
				[
					["Artisan's Tools", "Crafted Gear"],
					["Carpenter's Tools", "Ladder, Torch"],
					["Leatherworker's Tools", "Crossbow Bolt Case, Map or Scroll Case, Pouch"],
					["Mason's Tools", "Block and Tackle"],
					["Potter's Tools", "Jug, Lamp"],
					["Smith's Tools", "Ball Bearings, Bucket, Caltrops, Grappling Hook, Iron Pot"],
					["Tinker's Tools", "Bell, Shovel, Tinderbox"],
					["Weaver's Tools", "Basket, Rope, Net, Tent"],
					["Woodcarver's Tools", "Club, Greatclub, Quarterstaff"],
				],
			],
		},
	],
};
FeatsList["healer"] = {
	name: "Healer",
	source: [["PHB24", 201]],
	type: "origin",
	description: "##Battle Medic##. As a Utilize action, I can expend 1 use of a Healer's Kit to allow a creature within 5 ft to expend 1 Hit Die and regain HP equal to the HD's roll plus my Proficiency Bonus. ##Healing Rerolls##. Whenever I roll a 1 on the die to heal using a spell or this feat, I can reroll the die but must use the new roll.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Battle Medic***. If you have a Healer's Kit, you can expend one use of it and tend to a creature within 5 feet of yourself as a Utilize action. That creature can expend one of its Hit Point Dice, and you then roll that die. The creature regains a number of Hit Points equal to the roll plus your Proficiency Bonus.",
		"***Healing Rerolls***. Whenever you roll a die to determine the number of Hit Points you restore with a spell or with this feat's Battle Medic benefit, you can reroll the die if it rolls a 1, and you must use the new roll.",
	],
	action: [["action", "Battle Medic"]],
};
FeatsList["lucky"] = {
	name: "Lucky",
	source: [["PHB24", 201]],
	type: "origin",
	description: [
		"I gain a number of ##Luck Points## equal to my Proficiency Bonus that I regain " + (typePF ? "after" : "when") + " I finish a Long Rest. I can expend 1 of them to:",
		" \u2022 Give myself Advantage on a D20 Test.",
		" \u2022 Impose Disadvantage on an attack roll against me.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Luck Points***. You have a number of Luck Points equal to your Proficiency Bonus and can spend the points on the benefits below. You regain your expended Luck Points when you finish a Long Rest.",
		"***Advantage***. When you roll a d20 for a D20 Test, you can spend 1 Luck Point to give yourself Advantage on the roll.",
		"***Disadvantage***. When a creature rolls a d20 for an attack roll against you, you can spend 1 Luck Point to impose Disadvantage on that roll.",
	],
	limfeaname: "Luck Points",
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = Number(How('Proficiency Bonus'));",
	recovery: "Long Rest",
};
FeatsList["musician"] = {
	name: "Musician",
	source: [["PHB24", 201]],
	type: "origin",
	description: [
		"At the end of a Short or Long Rest, I can play an instrument I'm proficient with to give Heroic Inspiration to a number of allies up to my Proficiency Bonus, if they hear the song.",
		"I gain proficiency with three Musical Instruments of my choice.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Instrument Training***. You gain proficiency with three Musical Instruments of your choice.",
		"***Encouraging Song***. As you finish a Short or Long Rest, you can play a song on a Musical Instrument with which you have proficiency and give Heroic Inspiration to allies who hear the song. The number of allies you can affect in this way equals your Proficiency Bonus.",
	],
	toolProfs: [["A Musical Instrument", 3]],
};
FeatsList["tavern brawler"] = {
	name: "Tavern Brawler",
	source: [["PHB24", 202]],
	type: "origin",
	description: "Once per turn when I hit a creature with an Unarmed Strike as part of the Attack action on my turn, I can deal damage to the target and also push it 5 ft away from me. My Unarmed Strike deals 1d4 damage and I can reroll a 1 on its damage die, but must use the new roll. I'm proficient with improvised weapons. ",
	descriptionFull: [
		"You gain the following benefits.",
		"***Enhanced Unarmed Strike***. When you hit with your Unarmed Strike and deal damage, you can deal Bludgeoning damage equal to 1d4 plus your Strength modifier instead of the normal damage of an Unarmed Strike.",
		"***Damage Rerolls***. Whenever you roll a damage die for your Unarmed Strike, you can reroll the die if it rolls a 1, and you must use the new roll.",
		"***Improvised Weaponry***. You have proficiency with improvised weapons.",
		"***Push***. When you hit a creature with an Unarmed Strike as part of the Attack action on your turn, you can deal damage to the target and also push it 5 feet away from you. You can use this benefit only once per turn.",
	],
	weaponProfs: [false, false, ["Improvised weapons"]],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.baseWeaponName == "improvised weapon" || /improvised/i.test(v.WeaponName + v.baseWeaponName) || /improvised weapon/i.test(v.theWea.type)) {
					fields.Proficiency = true;
				};
				if (v.baseWeaponName == "unarmed strike") {
					fields.Description += (fields.Description ? "; " : "") + "1/turn also push 5 ft; reroll 1 on damage";
					if (fields.Damage_Die == 1) fields.Damage_Die = "1d4";
				};
			},
			"My Unarmed Strike deals 1d4 damage instead of 1.\n \u2022 Whenever I roll a 1 on the damage die of an Unarmed Strike, I can reroll it but must use the new roll.\n \u2022 Once per turn as part of the Attack action on my turn, I can deal damage and push the target 5 ft away from me.",
		],
	},
};
FeatsList["tough"] = {
	name: "Tough",
	source: [["PHB24", 202]],
	type: "origin",
	description: "My Hit Point maximum increases by an amount equal to twice my character level when I gain this feat. Whenever I gain a character level thereafter, my Hit Point maximum increases by an additional 2 Hit Points.",
	descriptionFull: "Your Hit Point maximum increases by an amount equal to twice your character level when you gain this feat. Whenever you gain a character level thereafter, your Hit Point maximum increases by an additional 2 Hit Points.",
	calcChanges: {
		hp: function (totalHD) {
			return [totalHD * 2, "\n + " + totalHD + " \xD7 2 from the Tough feat (" + (totalHD * 2) + ")", true];
		},
	},
};
// General feats
FeatsList["actor"] = {
	name: "Actor",
	source: [["PHB24", 202]],
	type: "general",
	prerequisite: "Level 4+, Charisma 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Cha") >= 13;
	},
	description: "While disguised as a specific person, I have Advantage on Charisma (Deception or Performance) checks to convince others that I am that person. I am able to mimic the sounds and speech of others. DC 11 (8 + Cha mod + Prof Bonus) Wisdom (Insight) check to determine the effect is faked. [+1 Charisma]",
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Cha Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Charisma score by 1, to a maximum of 20.",
		"***Impersonation***. While you're disguised as a real or fictional person, you have Advantage on Charisma (Deception or Performance) checks to convince others that you are that person.",
		"***Mimicry***. You can mimic the sounds of other creatures, including speech. A creature that hears the mimicry must succeed on a Wisdom (Insight) check to determine the effect is faked (8 plus your Charisma modifier and Proficiency Bonus).",
	],
	scores: [0, 0, 0, 0, 0, 1],
};
FeatsList["athlete"] = {
	name: "Athlete",
	source: [["PHB24", 202]],
	type: "general",
	prerequisite: "Level 4+, Strength or Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Str") >= 13 || What("Dex") >= 13);
	},
	description: [
		"I gain a Climb Speed equal to my Speed.",
		"I can make a running Long or High Jump after moving only 5 ft.",
		"I can right myself from the Prone condition with only 5 ft of movement. [+1 Str or Dex]",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Climb Speed***. You gain a Climb Speed equal to your Speed.",
		"***Hop Up***. When you have the Prone condition, you can right yourself with only 5 feet of movement.",
		"***Jumping***. You can make a running Long or High Jump after moving only 5 feet.",
	],
	speed: { climb: { spd: "walk", enc: "walk" } },
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: [
			"I gain a Climb Speed equal to my Speed.",
			"I can make a running Long or High Jump after moving only 5 ft.",
			"I can right myself from the Prone condition with only 5 ft of movement. [+1 Strength]",
		],
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: [
			"I gain a Climb Speed equal to my Speed.",
			"I can make a running Long or High Jump after moving only 5 ft.",
			"I can right myself from the Prone condition with only 5 ft of movement. [+1 Dexterity]",
		],
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["charger"] = {
	name: "Charger",
	source: [["PHB24", 202]],
	type: "general",
	prerequisite: "Level 4+, Strength or Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Str") >= 13 || What("Dex") >= 13);
	},
	description: "When I take the Dash action, my Speed increases by 10 ft for that action. If I move at least 10 ft in a straight line towards an enemy and hit it with a melee attack as part of the Attack action, once per turn I may either deal it +1d8 damage or push it 10 ft away from me if it's no more than 1 size larger. [+1 Str or Dex]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Improved Dash***. When you take the Dash action, your Speed increases by 10 feet for that action.",
		"***Charge Attack***. If you move at least 10 feet in a straight line toward a target immediately before hitting it with a melee attack roll as part of the Attack action, choose one of the following effects: gain a 1d8 bonus to the attack's damage roll, or push the target up to 10 feet away if it is no more than one size larger than you. You can use this benefit only once on each of your turns.",
	],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "When I take the Dash action, my Speed increases by 10 ft for that action. If I move at least 10 ft in a straight line towards an enemy and hit it with a melee attack as part of the Attack action, once per turn I may either deal +1d8 damage or push the target 10 ft away from me if it's no more than 1 size larger. [+1 Str" + (typePF ? "]" : "ength]"),
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "When I take the Dash action, my Speed increases by 10 ft for that action. If I move at least 10 ft in a straight line towards an enemy and hit it with a melee attack as part of the Attack action, once per turn I may either deal +1d8 damage or push the target 10 ft away from me if it's no more than 1 size larger. [+1 Dex" + (typePF ? "]" : "terity]"),
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["chef"] = {
	name: "Chef",
	source: [["PHB24", 202]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "I'm proficient with Cook's Utensils. In a Short Rest I can cook for 4+Prof Bonus creatures. If they eat and spend 1+ HD in that rest, they heal +1d8 HP. In 1 hour or after a Long Rest, I can cook Prof Bonus of special treats that last for 8 hours. As a Bonus Action, one can eat a treat to gain my Prof Bonus of Temp HP.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution or Wisdom score by 1, to a maximum of 20.",
		"***Cook's Utensils***. You gain proficiency with Cook's Utensils if you don't already have it.",
		"***Replenishing Meal***. As part of a Short Rest, you can cook special food if you have ingredients and Cook's Utensils on hand. You can prepare enough of this food for a number of creatures equal to 4 plus your Proficiency Bonus. At the end of the Short Rest, any creature who eats the food and spends one or more Hit Dice to regain Hit Points regains an extra 1d8 Hit Points.",
		"***Bolstering Treats***. With 1 hour of work or when you finish a Long Rest, you can cook a number of treats equal to your Proficiency Bonus if you have ingredients and Cook's Utensils on hand. These special treats last 8 hours after being made. A creature can use a Bonus Action to eat one of those treats to gain a number of Temporary Hit Points equal to your Proficiency Bonus.",
	],
	toolProfs: ["Cook's Utensils"],
	toNotesPage: [{
		name: "Replenishing Meal",
		note: ["As part of a Short Rest, I can cook special food if I have ingredients and Cook's Utensils on hand. I can prepare enough of this food for a number of creatures equal to 4 plus my Proficiency Bonus. At the end of the Short Rest, any creature who eats the food and spends one or more Hit Dice to regain Hit Points regains an extra 1d8 Hit Points."],
	}, {
		name: "Bolstering Treats",
		note: [
			"With 1 hour of work or when I finish a Long Rest, I can cook a number of treats equal to my Proficiency Bonus if I have ingredients and Cook's Utensils on hand. These special treats last 8 hours after being made.",
			"As a Bonus Action, a creature can eat one of those treats to gain a number of Temporary Hit Points equal to my Proficiency Bonus.",
		],
		amendTo: "Replenishing Meal",
	}],
	choices: ["Constitution", "Wisdom"],
	choicesNotInMenu: true,
	"constitution": {
		description: "I'm proficient with Cook's Utensils. In a Short Rest I can cook for 4+Prof Bonus creatures. If they eat and spend 1+ HD in that rest, they heal +1d8 HP. In 1 hour or after a Long Rest, I can cook Prof Bonus of special treats that last for 8 hours. As a Bonus Action, one can eat a treat to gain my Prof Bonus of Temp HP." + (typePF ? "" : " [+1 Constitution]"),
		scores: [0, 0, 1, 0, 0, 0],
	},
	"wisdom": {
		description: "I'm proficient with Cook's Utensils. In a Short Rest I can cook for 4+Prof Bonus creatures. If they eat and spend 1+ HD in that rest, they heal +1d8 HP. In 1 hour or after a Long Rest, I can cook Prof Bonus of special treats that last for 8 hours. As a Bonus Action, one can eat a treat to gain my Prof Bonus of Temp HP." + (typePF ? "" : " [+1 Wisdom]"),
		scores: [0, 0, 0, 0, 1, 0],
	},
};
FeatsList["crossbow expert"] = {
	name: "Crossbow Expert",
	source: [["PHB24", 203]],
	type: "general",
	prerequisite: "Level 4+, Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Dex") >= 13;
	},
	description: "I ignore the Loading property of Hand, Light, and Heavy Crossbows. Being within 5 ft of an enemy doesn't impose Disadvantage on my crossbow attacks. I can add my ability modifier to the damage of off-hand attacks I make with crossbows that have the light property. [+1 Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity score by 1, to a maximum of 20.",
		"***Ignore Loading***. You ignore the Loading property of the Hand Crossbow, Heavy Crossbow, and Light Crossbow (all called crossbows elsewhere in this feat). If you're holding one of them, you can load a piece of ammunition into it even if you lack a free hand.",
		"***Firing in Melee***. Being within 5 feet of an enemy doesn't impose Disadvantage on your attack rolls with crossbows.",
		"***Dual Wielding***. When you make the extra attack of the Light property, you can add your ability modifier to the damage of the extra attack if that attack is with a crossbow that has the Light property and you aren't already adding that modifier to the damage.",
	],
	scores: [0, 1, 0, 0, 0, 0],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (/(hand|heavy|light) crossbow/i.test(v.baseWeaponName)) {
					fields.Description = fields.Description.replace(/([,;]? ?loading|loading[,;]? ?)/i, "");
					if (v.isOffHand && /\blight\b/i.test(fields.Description))  {
						output.modToDmg = true;
					};
				};
			},
			"I ignore the Loading property of the Hand Crossbow, Heavy Crossbow, and Light Crossbow.",
		],
	},
};
FeatsList["crusher"] = {
	name: "Crusher",
	source: [["PHB24", 203]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Once per turn when my attack deals Bludgeoning damage to a creature up to one size larger than me, I can move it 5 ft to an empty space. When I score a Critical Hit that deals Bludgeoning damage to a creature, attack rolls against that creature have Advantage until the start of my next turn. [+1 Str or Con]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Constitution score by 1, to a maximum of 20.",
		"***Push***. Once per turn, when you hit a creature with an attack that deals Bludgeoning damage, you can move it 5 feet to an unoccupied space if the target is no more than one size larger than you.",
		"***Enhanced Critical***. When you score a Critical Hit that deals Bludgeoning damage to a creature, attack rolls against that creature have Advantage until the start of your next turn.",
	],
	choices: ["Strength", "Constitution"],
	choicesNotInMenu: true,
	"strength": {
		description: "Once per turn when my attack deals Bludgeoning damage to a creature up to one size larger than me, I can move it 5 ft to an empty space. When I score a Critical Hit that deals Bludgeoning damage to a creature, attack rolls against that creature have Advantage until the start of my next turn. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"constitution": {
		description: "Once per turn when my attack deals Bludgeoning damage to a creature up to one size larger than me, I can move it 5 ft to an empty space. When I score a Critical Hit that deals Bludgeoning damage to a creature, attack rolls against that creature have Advantage until the start of my next turn. [+1 Constitution]",
		scores: [0, 0, 1, 0, 0, 0],
	},
};
FeatsList["defensive duelist"] = {
	name: "Defensive Duelist",
	source: [["PHB24", 203]],
	type: "general",
	prerequisite: "Level 4+, Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Dex") >= 13;
	},
	description: "##Parry##. As a reaction when I'm holding a Finesse weapon and another creature hits me with a melee attack, I can add my Proficiency Bonus to my Armor Class, potentially causing the attack to miss me. I gain this bonus to my AC against melee attacks until the start of my next turn. [+1 Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity score by 1, to a maximum of 20.",
		"***Parry***. If you're holding a Finesse weapon and another creature hits you with a melee attack, you can take a Reaction to add your Proficiency Bonus to your Armor Class, potentially causing the attack to miss you. You gain this bonus to your AC against melee attacks until the start of your next turn.",
	],
	scores: [0, 1, 0, 0, 0, 0],
	action: [["reaction", "Parry"]],
};
FeatsList["dual wielder"] = {
	name: "Dual Wielder",
	source: [["PHB24", 203]],
	type: "general",
	prerequisite: "Level 4+, Strength or Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Str") >= 13 || What("Dex") >= 13);
	},
	description: "I can draw and stow 2 non-Two-Handed weapons at a time. If I take the Attack action on my turn to attack with a Light weapon, I can make an off-hand attack with another non-Two-Handed weapon as a Bonus Action. I don't add my ability modifier to this attack's damage unless it is negative. [+1 Str or Dex]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Enhanced Dual Wielding***. When you take the Attack action on your turn and attack with a weapon that has the Light property, you can make one extra attack as a Bonus Action later on the same turn with a different weapon, which must be a Melee weapon that lacks the Two-Handed property. You don't add your ability modifier to the extra attack's damage unless that modifier is negative.",
		"***Quick Draw***. You can draw or stow two weapons that lack the Two-Handed property when you would normally be able to draw or stow only one.",
	],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "I can draw and stow 2 non-Two-Handed weapons at a time. If I take the Attack action on my turn to attack with a Light weapon, I can make an off-hand attack with another non-Two-Handed weapon as a Bonus Action. I don't add my ability modifier to this attack's damage unless it is negative. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "I can draw and stow 2 non-Two-Handed weapons at a time. If I take the Attack action on my turn to attack with a Light weapon, I can make an off-hand attack with another non-Two-Handed weapon as a Bonus Action. I don't add my ability modifier to this attack's damage unless it is negative. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["durable"] = {
	name: "Durable",
	source: [["PHB24", 203]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: [
		"##Defy Death##. I have Advantage on Death Saving Throws.",
		"##Speedy Recovery##. As a Bonus Action, I can expend and roll one of my Hit Dice to regain a number of Hit Points equal to the roll. [+1 Constitution]",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution score by 1, to a maximum of 20.",
		"***Defy Death***. You have Advantage on Death Saving Throws.",
		"***Speedy Recovery***. As a Bonus Action, you can expend one of your Hit Point Dice, roll the die, and regain a number of Hit Points equal to the roll.",
	],
	scores: [0, 0, 1, 0, 0, 0],
	savetxt: {
		text: ["**Adv on** Death Saves"],
	},
	action: [["bonus action", "Speedy Recovery (1 HD)"]],
};
FeatsList["elemental adept"] = {
	name: "Elemental Adept",
	source: [["PHB24", 203]],
	type: "general",
	prerequisite: "Level 4+, Spellcasting or Pact Magic Feature",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.isSpellcastingClass;
	},
	description: "Choose one of the damage types: Acid, Cold, Fire, Lightning, or Thunder. Spells I cast ignore resistance to damage from this damage type. For any spell I cast that deals this damage type, I can treat any 1 on a damage die as a 2. [+1 Int, Wis, or Cha]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Energy Mastery***. Choose one of the following damage types: Acid, Cold, Fire, Lightning, or Thunder. Spells you cast ignore Resistance to damage of the chosen type. In addition, when you roll damage for a spell you cast that deals damage of that type, you can treat any 1 on a damage die as a 2.",
		"***Repeatable***. You can take this feat more than once, but you must choose a different damage type each time for Energy Mastery.",
	],
	scorestxt: "+1 Intelligence, Wisdom, or Charisma",
	allowDuplicates: true,
	choices: ["Acid Energy Mastery", "Cold Energy Mastery", "Fire Energy Mastery", "Lightning Energy Mastery", "Thunder Energy Mastery"],
	"acid energy mastery": {
		name: "Elemental Adept [Acid]",
		description: [
			"Spells cast by me ignore Resistance to Acid damage.",
			"When I roll damage for a spell casted by me that deals Acid damage, I can treat any 1 on a damage die as a 2.",
			"[+1 Intelligence, Wisdom, or Charisma]",
		],
	},
	"cold energy mastery": {
		name: "Elemental Adept [Cold]",
		description: [
			"Spells cast by me ignore Resistance to Cold damage.",
			"When I roll damage for a spell casted by me that deals Cold damage, I can treat any 1 on a damage die as a 2.",
			"[+1 Intelligence, Wisdom, or Charisma]",
		],
	},
	"fire energy mastery": {
		name: "Elemental Adept [Fire]",
		description: [
			"Spells cast by me ignore Resistance to Fire damage.",
			"When I roll damage for a spell casted by me that deals Fire damage, I can treat any 1 on a damage die as a 2.",
			"[+1 Intelligence, Wisdom, or Charisma]",
		],
	},
	"lightning energy mastery": {
		name: "Elemental Adept [Lightning]",
		description: [
			"Spells cast by me ignore Resistance to Lightning damage.",
			"When I roll damage for a spell casted by me that deals Lightning damage, I can treat any 1 on a damage die as a 2.",
			"[+1 Intelligence, Wisdom, or Charisma]",
		],
	},
	"thunder energy mastery": {
		name: "Elemental Adept [Thunder]",
		description: [
			"Spells cast by me ignore Resistance to Thunder damage.",
			"When I roll damage for a spell casted by me that deals Thunder damage, I can treat any 1 on a damage die as a 2.",
			"[+1 Intelligence, Wisdom, or Charisma]",
		],
	},
};
FeatsList["fey-touched"] = {
	name: "Fey-Touched",
	source: [["PHB24", 204]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "I learn *Misty Step* and one 1st-level Divination or Enchantment spell. I always have these spells prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and by expending a spell slot as normal. The spells' spellcasting ability is the ability increased by this feat. [+1 Int, Wis, or Cha]",
	descriptionFull: [
		"Your exposure to the Feywild's magic grants you the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Fey Magic***. Choose one level 1 spell from the Divination or Enchantment school of magic. You always have that spell and the *Misty Step* spell prepared. You can cast each of these spells without expending a spell slot. Once you cast either spell in this way, you can't cast that spell in this way again until you finish a Long Rest. You can also cast these spells using spell slots you have of the appropriate level. The spells' spellcasting ability is the ability increased by this feat.",
	],
	spellFirstColTitle: "PR",
	spellcastingBonus: [{
		name: "Misty Step",
		spells: ["misty step"],
		selection: ["misty step"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "1st-level Ench/Div spell",
		school: ["Ench", "Div"],
		level: [1, 1],
		firstCol: "oncelr+markedbox",
	}],
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: "I learn Misty Step and one 1st-level Divination or Enchantment spell. I always have these spell prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and can cast them by expending a spell slot as normal. Intelligence is my spellcasting ability for these spells. [+1 Int" + (typePF ? "]" : "elligence]"),
		spellcastingAbility: 4,
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: "I learn Misty Step and one 1st-level Divination or Enchantment spell. I always have these spell prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and can cast them by expending a spell slot as normal. Wisdom is my spellcasting ability for these spells. [+1 Wisdom]",
		spellcastingAbility: 5,
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: "I learn Misty Step and one 1st-level Divination or Enchantment spell. I always have these spell prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and can cast them by expending a spell slot as normal. Charisma is my spellcasting ability for these spells. [+1 Charisma]",
		spellcastingAbility: 6,
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["great weapon master"] = {
	name: "Great Weapon Master",
	source: [["PHB24", 204]],
	type: "general",
	prerequisite: "Level 4+, Strength 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Str") >= 13;
	},
	description: [
		"##Heavy Weapon Mastery##. During the Attack action on my turn, I can add my Proficiency Bonus to the damage of " + (typePF ? "Heavy weapons. " : "weapons with the Heavy property."),
		"##Hew##. Immediately after I reduce a creature to 0 HP with a melee weapon or score a Critical Hit with one, I can make another attack with that weapon as a Bonus Action. [+1 Str]",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength score by 1, to a maximum of 20.",
		"***Heavy Weapon Mastery***. When you hit a creature with a weapon that has the Heavy property as part of the Attack action on your turn, you can cause the weapon to deal extra damage to the target. The extra damage equals your Proficiency Bonus.",
		"***Hew***. Immediately after you score a Critical Hit with a Melee weapon or reduce a creature to 0 Hit Points with one, you can make one attack with the same weapon as a Bonus Action.",
	],
	scores: [1, 0, 0, 0, 0, 0],
	action: [["bonus action", "Hew (Great Weapon Master)"]],
	calcChanges: {
		atkCalc: [
			function (fields, v, output) {
				if (v.isWeapon && /heavy/i.test(fields.Description) && /\bgwm\b|power.{0,3}attack|great.{0,3}weapon.{0,3}master/i.test(v.WeaponTextName)) {
					output.extraDmg += Number(How("Proficiency Bonus"));
				};
			},
			"If I include the words 'Power Attack', 'Great Weapon Master', or 'GWM' in the name of a weapon with the Heavy property, my Proficiency Bonus is added to its damage.",
		],
	},
};
FeatsList["heavily armored"] = {
	name: "Heavily Armored",
	source: [["PHB24", 204]],
	type: "general",
	prerequisite: "Level 4+, Medium Armor Training",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.mediumArmorProf;
	},
	description: "I gain training with Heavy armor. [+1 Strength or Constitution]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution or Strength score by 1, to a maximum of 20.",
		"***Armor Training***. You gain training with Heavy armor.",
	],
	armorProfs: [false, false, true, false],
	choices: ["Constitution", "Strength"],
	choicesNotInMenu: true,
	"strength": {
		description: "I gain training with Heavy armor. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"constitution": {
		description: "I gain training with Heavy armor. [+1 Constitution]",
		scores: [0, 0, 1, 0, 0, 0],
	},
};
FeatsList["heavy armor master"] = {
	name: "Heavy Armor Master",
	source: [["PHB24", 204]],
	type: "general",
	prerequisite: "Level 4+, Heavy Armor Training",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.heavyArmorProf;
	},
	description: "When I'm hit by an attack while I'm wearing Heavy armor, any Bludgeoning, Piercing, and Slashing damage dealt to me by that attack is reduced by an amount equal to my Proficiency Bonus. [+1 Strength or Constitution]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution or Strength score by 1, to a maximum of 20.",
		"***Damage Reduction***. When you're hit by an attack while you're wearing Heavy armor, any Bludgeoning, Piercing, and Slashing damage dealt to you by that attack is reduced by an amount equal to your Proficiency Bonus.",
	],
	choices: ["Constitution", "Strength"],
	choicesNotInMenu: true,
	"strength": {
		description: "When I'm hit by an attack while I'm wearing Heavy armor, any Bludgeoning, Piercing, and Slashing damage dealt to me by that attack is reduced by an amount equal to my Proficiency Bonus. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"constitution": {
		description: "When I'm hit by an attack while I'm wearing Heavy armor, any Bludgeoning, Piercing, and Slashing damage dealt to me by that attack is reduced by an amount equal to my Proficiency Bonus. [+1 Constitution]",
		scores: [0, 0, 1, 0, 0, 0],
	},
};
FeatsList["inspiring leader"] = {
	name: "Inspiring Leader",
	source: [["PHB24", 204]],
	type: "general",
	prerequisite: "Level 4+, Wisdom or Charisma 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Wis") >= 13 || What("Cha") >= 13);
	},
	description: "When I finish a Short or Long Rest, I can give an inspiring performance. I can choose up to six allies within 30 ft (or five and myself) who witness this performance to each gain 6 Temporary Hit Points (my character level + my ABILITY modifier). [+1 ABILITY]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Wisdom or Charisma score by 1, to a maximum of 20.",
		"***Bolstering Performance***. When you finish a Short or Long Rest, you can give an inspiring performance: a speech, song, or dance. When you do so, choose up to six allies (which can include yourself) within 30 feet of yourself who witness the performance. The chosen creatures each gain Temporary Hit Points equal to your character level plus the modifier of the ability you increased with this feat.",
	],
	choices: ["Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"wisdom": {
		calculate: 'var ability = "Wisdom"; var tempHP = Number(What(ability.substring(0,3) + " Mod")) + Number(What("Character Level")); event.value = event.value.replace(/ABILITY/g, ability).replace(/\\d+ (Temporary Hit Points)/, tempHP + " $1");',
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		calculate: 'var ability = "Charisma"; var tempHP = Number(What(ability.substring(0,3) + " Mod")) + Number(What("Character Level")); event.value = event.value.replace(/ABILITY/g, ability).replace(/\\d+ (Temporary Hit Points)/, tempHP + " $1");',
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["keen mind"] = {
	name: "Keen Mind",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+, Intelligence 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Int") >= 13;
	},
	description: "##Quick Study##. I can take the Study action as a Bonus Action. ##Lore Knowledge##. I gain proficiency in one Intelligence skill of my choice. If I already have proficiency in it, I gain Expertise in it. [+1 Intelligence]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence score by 1, to a maximum of 20.",
		"***Lore Knowledge***. Choose one of the following skills: Arcana, History, Investigation, Nature, or Religion. If you lack proficiency in the chosen skill, you gain proficiency in it, and if you already have proficiency in it, you gain Expertise in it.",
		"***Quick Study***. You can take the Study action as a Bonus Action.",
	],
	scores: [0, 0, 0, 1, 0, 0],
	action: [["bonus action", "Study"]],
	choices: ["Arcana", "History", "Investigation", "Nature", "Religion"],
	choicesNotInMenu: true,
	"arcana": {
		description: [
			"##Quick Study##. I can take the Study action as a Bonus Action.",
			"##Lore Knowledge##. I gain proficiency in the Arcana skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		skills: [["Arcana", "increment"]],
	},
	"history": {
		description: [
			"##Quick Study##. I can take the Study action as a Bonus Action.",
			"##Lore Knowledge##. I gain proficiency in the History skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		skills: [["History", "increment"]],
	},
	"investigation": {
		description: [
			"##Quick Study##. I can take the Study action as a Bonus Action.",
			"##Lore Knowledge##. I gain proficiency in the Investigation skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		skills: [["Investigation", "increment"]],
	},
	"nature": {
		description: [
			"##Quick Study##. I can take the Study action as a Bonus Action.",
			"##Lore Knowledge##. I gain proficiency in the Nature skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		skills: [["Nature", "increment"]],
	},
	"religion": {
		description: [
			"##Quick Study##. I can take the Study action as a Bonus Action.",
			"##Lore Knowledge##. I gain proficiency in the Religion skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		skills: [["Religion", "increment"]],
	},
};
FeatsList["lightly armored"] = {
	name: "Lightly Armored",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "I gain training with Light armor and Shields. [+1 Strength or Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Armor Training***. You gain training with Light armor and Shields.",
	],
	armorProfs: [true, false, false, true],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "I gain training with Light armor and Shields. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "I gain training with Light armor and Shields. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["mage slayer"] = {
	name: "Mage Slayer",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "##Concentration Breaker##. When I damage a creature that is Concentrating, they have Disadvantage on their save to maintain it." + (typePF ? " " : "\n") + "##Guarded Mind##. Once per Short or Long Rest when I fail an Intelligence, Wisdom, or Charisma saving throw, I can cause myself to succeed instead. [+1 Strength or Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Concentration Breaker***. When you damage a creature that is Concentrating, it has Disadvantage on the saving throw it makes to maintain Concentration.",
		"***Guarded Mind***. If you fail an Intelligence, a Wisdom, or a Charisma saving throw, you can cause yourself to succeed instead. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
	],
	extraLimitedFeatures: [{
		name: "Guarded Mind (Mage Slayer)",
		usages: 1,
		recovery: "Short Rest",
	}],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "##Concentration Breaker##. When I damage a creature that is Concentrating, they have Disadvantage on their save to maintain it." + (typePF ? " " : "\n") + "##Guarded Mind##. Once per Short or Long Rest when I fail an Intelligence, Wisdom, or Charisma saving throw, I can cause myself to succeed instead. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "##Concentration Breaker##. When I damage a creature that is Concentrating, they have Disadvantage on their save to maintain it." + (typePF ? " " : "\n") + "##Guarded Mind##. Once per Short or Long Rest when I fail an Intelligence, Wisdom, or Charisma saving throw, I can cause myself to succeed instead. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["martial weapon training"] = {
	name: "Martial Weapon Training",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "I gain proficiency with Martial weapons. [+1 Strength or Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Weapon Proficiency***. You gain proficiency with Martial weapons.",
	],
	weaponProfs: [false, true],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "I gain proficiency with Martial weapons. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "I gain proficiency with Martial weapons. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["medium armor master"] = {
	name: "Medium Armor Master",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+, Medium Armor Training",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.mediumArmorProf;
	},
	description: "While I'm wearing Medium armor, I can add 3, rather than 2 to my AC if I have a Dexterity score of 16 or higher. [+1 Strength or Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Dexterous Wearer***. While you're wearing Medium armor, you can add 3, rather than 2 to your AC if you have a Dexterity score of 16 or higher.",
	],
	eval: function () {
		Value("Medium Armor Max Mod", 3);
		ApplyArmor(What("AC Armor Description"));
	},
	removeeval: function () {
		tDoc.resetForm(["Medium Armor Max Mod"]);
		ApplyArmor(What("AC Armor Description"));
	},
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "While I'm wearing Medium armor, I can add 3, rather than 2 to my AC if I have a Dexterity score of 16 or higher. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "While I'm wearing Medium armor, I can add 3, rather than 2 to my AC if I have a Dexterity score of 16 or higher. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["moderately armored"] = {
	name: "Moderately Armored",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+, Light Armor Training",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.lightArmorProf;
	},
	description: "I gain training with Medium armor. [+1 Strength or Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Armor Training***. You gain training with Medium armor.",
	],
	armorProfs: [false, true, false, false],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "I gain training with Medium armor. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "I gain training with Medium armor. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["mounted combatant"] = {
	name: "Mounted Combatant",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength, Dexterity, or Wisdom score by 1, to a maximum of 20.",
		"***Mounted Strike***. While mounted, you have Advantage on attack rolls against any unmounted creature within 5 feet of your mount that is at least one size smaller than the mount.",
		"***Leap Aside***. If your mount is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, it instead takes no damage if it succeeds on the saving throw and only half damage if it fails. For your mount to gain this benefit, you must be riding it, and neither of you can have the Incapacitated condition.",
		"***Veer***. While mounted, you can force an attack that hits your mount to hit you instead if you don't have the Incapacitated condition.",
	],
	choices: ["Strength", "Dexterity", "Wisdom"],
	choicesNotInMenu: true,
	"strength": {
		description: "While I'm mounted and not Incapacitated:" +
			(typePF ? " \u2022 I have Adv on attacks vs unmounted within 5 ft that are smaller than my mount." : " ##\u2022 Mounted Strike##. I have Advantage on attacks vs unmounted within 5 ft that are smaller than my mount.") +
			(typePF ? " \u2022 " : " ##\u2022 Leap Aside##. ") + "If my mount is not Incapacitated and makes a Dex save to halve the damage, it takes none on a pass and half on a fail." +
			(typePF ? "\n\u2022 " : " ##\u2022 Veer##. ") + "When an attack hits my mount, I can have it hit me instead." +
			(typePF ? "" : " [+1 Str]"),
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "While I'm mounted and not Incapacitated:" +
			(typePF ? " \u2022 " : " ##\u2022 Mounted Strike##. ") + "I have Advantage on attacks vs unmounted within 5 ft that are smaller than my mount." +
			(typePF ? " \u2022 " : " ##\u2022 Leap Aside##. ") + "If my mount is not Incapacitated and makes a Dex save to halve the damage, it takes none on a pass and half on a fail." +
			(typePF ? "\n\u2022 " : " ##\u2022 Veer##. ") + "When an attack hits my mount, I can have it hit me instead." +
			(typePF ? "" : " [+1 Dex]"),
		scores: [0, 1, 0, 0, 0, 0],
	},
	"wisdom": {
		description: "While I'm mounted and not Incapacitated:" +
			(typePF ? " \u2022 " : " ##\u2022 Mounted Strike##. ") + "I have Advantage on attacks vs unmounted within 5 ft that are smaller than my mount." +
			(typePF ? " \u2022 " : " ##\u2022 Leap Aside##. ") + "If my mount is not Incapacitated and makes a Dex save to halve the damage, it takes none on a pass and half on a fail." +
			(typePF ? "\n\u2022 " : " ##\u2022 Veer##. ") + "When an attack hits my mount, I can have it hit me instead." +
			(typePF ? "" : " [+1 Wis]"),
		scores: [0, 0, 0, 0, 1, 0],
	},
};
FeatsList["observant"] = {
	name: "Observant",
	source: [["PHB24", 205]],
	type: "general",
	prerequisite: "Level 4+, Intelligence or Wisdom 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Int") >= 13 || What("Wis") >= 13);
	},
	description: "##Quick Search##. I can take the Search action as a Bonus Action. ##Keen Observer##. I gain proficiency in Insight, Investigation, or Perception. If I already have proficiency in it, I gain Expertise in it. [+1 Intelligence or Wisdom]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence or Wisdom score by 1, to a maximum of 20.",
		"***Keen Observer***. Choose one of the following skills: Insight, Investigation, or Perception. If you lack proficiency with the chosen skill, you gain proficiency in it, and if you already have proficiency in it, you gain Expertise in it.",
		"***Quick Search***. You can take the Search action as a Bonus Action.",
	],
	action: [["bonus action", "Search"]],
	choices: [
		"Intelligence, Insight",
		"Intelligence, Investigation",
		"Intelligence, Perception",
		"Wisdom, Insight",
		"Wisdom, Investigation",
		"Wisdom, Perception",
	],
	choicesNotInMenu: true,
	"intelligence, insight": {
		description: [
			"##Quick Search##. I can take the Search action as a Bonus Action.",
			"##Keen Observer##. I gain proficiency in the Insight skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		scores: [0, 0, 0, 1, 0, 0],
		skills: [["Insight", "increment"]],
	},
	"intelligence, investigation": {
		description: [
			"##Quick Search##. I can take the Search action as a Bonus Action.",
			"##Keen Observer##. I gain proficiency in the Investigation skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		scores: [0, 0, 0, 1, 0, 0],
		skills: [["Investigation", "increment"]],
	},
	"intelligence, perception": {
		description: [
			"##Quick Search##. I can take the Search action as a Bonus Action.",
			"##Keen Observer##. I gain proficiency in the Perception skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Intelligence]",
		],
		scores: [0, 0, 0, 1, 0, 0],
		skills: [["Perception", "increment"]],
	},
	"wisdom, insight": {
		description: [
			"##Quick Search##. I can take the Search action as a Bonus Action.",
			"##Keen Observer##. I gain proficiency in the Insight skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Wisdom]",
		],
		scores: [0, 0, 0, 0, 1, 0],
		skills: [["Insight", "increment"]],
	},
	"wisdom, investigation": {
		description: [
			"##Quick Search##. I can take the Search action as a Bonus Action.",
			"##Keen Observer##. I gain proficiency in the Investigation skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Wisdom]",
		],
		scores: [0, 0, 0, 0, 1, 0],
		skills: [["Investigation", "increment"]],
	},
	"wisdom, perception": {
		description: [
			"##Quick Search##. I can take the Search action as a Bonus Action.",
			"##Keen Observer##. I gain proficiency in the Perception skill. If I already have proficiency in it, I gain Expertise in it.",
			"[+1 Wisdom]",
		],
		scores: [0, 0, 0, 0, 1, 0],
		skills: [["Perception", "increment"]],
	},
};
FeatsList["piercer"] = {
	name: "Piercer",
	source: [["PHB24", 206]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "##Puncture##. Once per turn when I hit a creature with an attack that deals Piercing damage, I can reroll one of its damage dice and must use this new roll. ##Enhanced Critical##. When I score a Critical Hit that deals Piercing damage to a creature, I add one extra damage die to the Piercing damage. [+1 Strength or Dexterity]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Puncture***. Once per turn, when you hit a creature with an attack that deals Piercing damage, you can reroll one of the attack's damage dice, and you must use the new roll.",
		"***Enhanced Critical***. When you score a Critical Hit that deals Piercing damage to a creature, you can roll one additional damage die when determining the extra Piercing damage the target takes.",
	],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (/pierc/i.test(fields.Damage_Type)) {
					var descrAdd = "1/turn reroll 1 dmg die";
					var dmgDice = fields.Damage_Die.match(/(\b\w|\b\d+|\b)d\d+/ig);
					if (dmgDice && !v.isDC) {
						var dieSize = dmgDice.reduce(function (acc, val) {
							var size = Number(val.replace(/.+d/, ""));
							return size > acc ? size : acc;
						}, 0);
						descrAdd += "; Crit: +1d" + dieSize + " dmg";
					};
					fields.Description += (fields.Description ? "; " : "") + descrAdd;
				};
			},
			"Attacks that deal Piercing damage get the benefits from the Piercer feat added to their description: Once per turn reroll 1 damage die, and to roll an extra damage die on a Critical Hit.",
		],
	},
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "##Puncture##. Once per turn, when I hit a creature with an attack that deals Piercing damage, I can reroll one of its damage dice and must use this new roll." +
			(typePF ? " " : "\n") + "##Enhanced Critical##. When I score a Critical Hit that deals Piercing damage to a creature, I add one extra damage die to the Piercing damage. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "##Puncture##. Once per turn, when I hit a creature with an attack that deals Piercing damage, I can reroll one of its damage dice and must use this new roll." +
			(typePF ? " " : "\n") + "##Enhanced Critical##. When I score a Critical Hit that deals Piercing damage to a creature, I add one extra damage die to the Piercing damage. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["poisoner"] = {
	name: "Poisoner",
	source: [["PHB24", 206]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Poison damage I deal ignores Resistance. As a Bonus Action, I can apply poison to " + (typePF ? "weapon/ammo" : "a weapon or piece of ammo") + ", lasting for 1 min or until used to damage. Creatures damaged this way must make a DC 10 Con save" + (typePF ? "" : " (8 + ABI mod + Prof Bonus)") + " or take 2d8 Poison damage and be Poisoned until my next turn ends. I can create poisons, see Notes. [+1 ABI]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Intelligence score by 1, to a maximum of 20.",
		"***Potent Poison***. When you make a damage roll that deals Poison damage, it ignores Resistance to Poison damage.",
		"***Brew Poison***. You gain proficiency with the Poisoner's Kit. With 1 hour of work using such a kit and expending 50 GP worth of materials, you can create a number of poison doses equal to your Proficiency Bonus. As a Bonus Action, you can apply a poison dose to a weapon or piece of ammunition. Once applied, the poison retains its potency for 1 minute or until you deal damage with the poisoned item, whichever is shorter. When a creature takes damage from the poisoned item, that creature must succeed on a Constitution saving throw (8 plus the modifier of the ability increased by this feat and your Proficiency Bonus) or take 2d8 Poison damage and have the Poisoned condition until the end of your next turn.",
	],
	toolProfs: [["Poisoner's Kit"]],
	action: [["bonus action", "Apply Poison"]],
	toNotesPage: [{
		name: "Potent Poison",
		note: ["When I make a damage roll that deals Poison damage, it ignores Resistance to Poison damage."],
	}],
	choices: ["Dexterity", "Intelligence"],
	choicesNotInMenu: true,
	"dexterity": {
		calculate: 'var abi = "Dex"; var dc = 8 + Number(How("Proficiency Bonus")) + Number(What(abi + " Mod")); event.value = event.value.replace(/ABI/g, abi).replace(/DC \\d+/, "DC " + dc);',
		scores: [0, 1, 0, 0, 0, 0],
		toNotesPage: [{
			name: "Brew Poison",
			note: [
				"I gain proficiency with the Poisoner's Kit. With 1 hour of work using such a kit and expending 50 GP worth of materials, I can create a number of poison doses equal to my Proficiency Bonus.",
				"As a Bonus Action, I can apply a poison dose to a weapon or piece of ammunition. Once applied, the poison retains its potency for 1 minute or until I deal damage with the poisoned item, whichever is shorter.",
				"When a creature takes damage from the poisoned item, that creature must succeed on a Constitution saving throw (8 + my Proficiency Bonus + my Dexterity modifier) or take 2d8 Poison damage and have the Poisoned condition until the end of my next turn.",
			],
			amendTo: "Potent Poison",
		}],
	},
	"intelligence": {
		calculate: 'var abi = "Int"; var dc = 8 + Number(How("Proficiency Bonus")) + Number(What(abi + " Mod")); event.value = event.value.replace(/ABI/g, abi).replace(/DC \\d+/, "DC " + dc);',
		scores: [0, 0, 0, 1, 0, 0],
		toNotesPage: [{
			name: "Brew Poison",
			note: [
				"I gain proficiency with the Poisoner's Kit. With 1 hour of work using such a kit and expending 50 GP worth of materials, I can create a number of poison doses equal to my Proficiency Bonus.",
				"As a Bonus Action, I can apply a poison dose to a weapon or piece of ammunition. Once applied, the poison retains its potency for 1 minute or until I deal damage with the poisoned item, whichever is shorter.",
				"When a creature takes damage from the poisoned item, that creature must succeed on a Constitution saving throw (8 + my Proficiency Bonus + my Intelligence modifier) or take 2d8 Poison damage and have the Poisoned condition until the end of my next turn.",
			],
			amendTo: "Potent Poison",
		}],
	},
};
FeatsList["polearm master"] = {
	name: "Polearm Master",
	source: [["PHB24", 206]],
	type: "general",
	prerequisite: "Level 4+, Strength or Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Str") >= 13 || What("Dex") >= 13);
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Strength score by 1, to a maximum of 20.",
		"***Pole Strike***. Immediately after you take the Attack action and attack with a Quarterstaff, a Spear, or a weapon that has the Heavy and Reach properties, you can use a Bonus Action to make a melee attack with the opposite end of the weapon. The weapon deals Bludgeoning damage, and the weapon's damage die for this attack is a d4.",
		"***Reactive Strike***. While you're holding a Quarterstaff, a Spear, or a weapon that has the Heavy and Reach properties, you can take a Reaction to make one melee attack against a creature that enters the reach you have with that weapon.",
	],
	weaponOptions: [{
		name: "Pole Strike",
		regExpSearch: /pole strike|polearm master|^(?=.*(polearm|(quarterstaff|\bstaff\b|\bbo\b)|(spear|qiang|\byaris?\b)|(glaive|guandao|bisento|naginata)|(halberd|\bji\b|kamayari)|(lance|umayari)|(pike|\bmaos?\b|nagaeyari)))(?=.*butt)(?=.*end).*$/i,
		source: [["PHB24", 206]],
		ability: 1,
		type: "polearm master",
		damage: [1, 4, "bludgeoning"],
		range: "Melee",
		description: "As Bonus Action after Attack action with Quarterstaff, Spear, or Heavy Reach weapon",
		abilitytodamage: true,
		selectNow: true,
		isAlwaysProf: true,
	}],
	action: [
		["bonus action", "Pole Strike (after Attack action)"],
		["reaction", "Reactive Strike (if enters my reach)"],
	],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "While wielding a Quarterstaff, Spear, or Heavy Reach weapon: ##Pole Strike##. As a Bonus Action directly after an Attack action with it, I can make a 1d4 Bludgeoning attack with its other end. ##Reactive Strike##. As a Reaction when a creature enters my reach with it, I can make one melee attack against them." + (typePF ? "" : " [+1 Strength]"),
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "While wielding a Quarterstaff, Spear, or Heavy Reach weapon: ##Pole Strike##. As a Bonus Action directly after an Attack action with it, I can make a 1d4 Bludgeoning attack with its other end. ##Reactive Strike##. As a Reaction when a creature enters my reach with it, I can make one melee attack against them." + (typePF ? "" : " [+1 Dexterity]"),
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["resilient"] = {
	name: "Resilient",
	source: [["PHB24", 206]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Select an ability score using the square button on this feat line. I gain proficiency with the saving throw of that ability score and a +1 added to it.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Saving Throw Proficiency***. You gain saving throw proficiency with the chosen ability.",
	],
	choices: ["Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"strength": {
		description: "I gain proficiency with Strength saving throws. [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
		saves: ["Str"],
	},
	"dexterity": {
		description: "I gain proficiency with Dexterity saving throws. [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
		saves: ["Dex"],
	},
	"constitution": {
		description: "I gain proficiency with Constitution saving throws. [+1 Constitution]",
		scores: [0, 0, 1, 0, 0, 0],
		saves: ["Con"],
	},
	"intelligence": {
		description: "I gain proficiency with Intelligence saving throws. [+1 Intelligence]",
		scores: [0, 0, 0, 1, 0, 0],
		saves: ["Int"],
	},
	"wisdom": {
		description: "I gain proficiency with Wisdom saving throws. [+1 Wisdom]",
		scores: [0, 0, 0, 0, 1, 0],
		saves: ["Wis"],
	},
	"charisma": {
		description: "I gain proficiency with Charisma saving throws. [+1 Charisma]",
		scores: [0, 0, 0, 0, 0, 1],
		saves: ["Cha"],
	},
};
var PHB_RitualCasterDescription = [
	"##Ritual Spells##. I know a number of 1st-level Ritual spells equal to my Proficiency Bonus." + (typePF ? " " : "\n") + "I always have these spells prepared and can cast them as a Ritual or using spell slots.",
	"##Quick Ritual##. Once per Long Rest, I can cast a prepared Ritual spell using its regular casting time without " + (typePF ? "using" : "expending") + " a spell slot.",
]; if (typePF) PHB_RitualCasterDescription.reverse();
FeatsList["ritual caster"] = {
	name: "Ritual Caster",
	source: [["PHB24", 206]],
	type: "general",
	prerequisite: "Level 4+; Intelligence, Wisdom, or Charisma 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Int") >= 13 || What("Wis") >= 13 || What("Cha") >= 13);
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Ritual Spells***. Choose a number of level 1 spells equal to your Proficiency Bonus that have the Ritual tag. You always have those spells prepared, and you can cast them with any spell slots you have. The spells' spellcasting ability is the ability increased by this feat. Whenever your Proficiency Bonus increases thereafter, you can add an additional level 1 spell with the Ritual tag to the spells always prepared with this feature.",
		"***Quick Ritual***. With this benefit, you can cast a Ritual spell that you have prepared using its regular casting time rather than the extended time for a Ritual. Doing so doesn't require a spell slot. Once you cast the spell in this way, you can't use this benefit again until you finish a Long Rest.",
	],
	spellcastingBonus: [{
		name: "1st-level Ritual spell",
		ritual: true,
		level: [1, 1],
		times: ProficiencyBonusList,
		firstCol: "markedbox",
	}],
	extraLimitedFeatures: [{
		name: "Quick Ritual",
		usages: 1,
		recovery: "Long Rest",
	}],
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: PHB_RitualCasterDescription.join("\n") + (typePF ? " [+1 Int]" : " [+1 Intelligence]"),
		scores: [0, 0, 0, 1, 0, 0],
		spellcastingAbility: 4,
	},
	"wisdom": {
		description: PHB_RitualCasterDescription.join("\n") + (typePF ? " [+1 Wis]" : " [+1 Wisdom]"),
		scores: [0, 0, 0, 0, 1, 0],
		spellcastingAbility: 5,
	},
	"charisma": {
		description: PHB_RitualCasterDescription.join("\n") + (typePF ? " [+1 Cha]" : " [+1 Charisma]"),
		scores: [0, 0, 0, 0, 0, 1],
		spellcastingAbility: 6,
	},
};
FeatsList["sentinel"] = {
	name: "Sentinel",
	source: [["PHB24", 207]],
	type: "general",
	prerequisite: "Level 4+, Strength or Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Str") >= 13 || What("Dex") >= 13);
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Guardian***. Immediately after a creature within 5 feet of you takes the Disengage action or hits a target other than you with an attack, you can make an Opportunity Attack against that creature.",
		"***Halt***. When you hit a creature with an Opportunity Attack, the creature's Speed becomes 0 for the rest of the current turn.",
	],
	action: [["reaction", "Guardian (ally hit/enemy Disengages)"]],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: [
			"##Guardian##. When a creature within 5 ft of me takes the Disengage action or hits a target other than me with an attack, I can make an Opportunity Attack against them.",
			"##Halt##. When I make an Opportunity Attack against a creature, its Speed becomes 0 for the rest of the current turn. [+1 Strength]",
		],
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: [
			"##Guardian##. When a creature within 5 ft of me takes the Disengage action or hits a target other than me with an attack, I can make an Opportunity Attack against them.",
			"##Halt##. When I make an Opportunity Attack against a creature, its Speed becomes 0 for the rest of the current turn. [+1 Dexterity]",
		],
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["shadow-touched"] = {
	name: "Shadow-Touched",
	source: [["PHB24", 207]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "I learn *Invisibility* and one 1st-level Illusion or Necromancy spell. I always have these spells prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and by expending a spell slot as normal. The spells' spellcasting ability is the ability increased by this feat. [+1 Int, Wis, or Cha]",
	descriptionFull: [
		"Your exposure to the Shadowfell's magic grants you the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Shadow Magic***. Choose one level 1 spell from the Illusion or Necromancy school of magic. You always have that spell and the *Invisibility* spell prepared. You can cast each of these spells without expending a spell slot. Once you cast either spell in this way, you can't cast that spell in this way again until you finish a Long Rest. You can also cast these spells using spell slots you have of the appropriate level. The spells' spellcasting ability is the ability increased by this feat.",
	],
	spellFirstColTitle: "PR",
	spellcastingBonus: [{
		name: "Invisibility",
		spells: ["invisibility"],
		selection: ["invisibility"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "1st-level Illus/Necro spell",
		school: ["Illus", "Necro"],
		level: [1, 1],
		firstCol: "oncelr+markedbox",
	}],
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: "I learn Invisibility and one 1st-level Illusion or Necromancy spell. I always have these spell prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and can cast them by expending a spell slot as normal. Intelligence is my spellcasting ability for these spells. [+1 Intelligence]",
		spellcastingAbility: 4,
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: "I learn Invisibility and one 1st-level Illusion or Necromancy spell. I always have these spell prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and can cast them by expending a spell slot as normal. Wisdom is my spellcasting ability for these spells. [+1 Wisdom]",
		spellcastingAbility: 5,
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: "I learn Invisibility and one 1st-level Illusion or Necromancy spell. I always have these spell prepared. I can cast each once per Long Rest at their lowest level without expending a spell slot and can cast them by expending a spell slot as normal. Charisma is my spellcasting ability for these spells. [+1 Charisma]",
		spellcastingAbility: 6,
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["sharpshooter"] = {
	name: "Sharpshooter",
	source: [["PHB24", 207]],
	type: "general",
	prerequisite: "Level 4+, Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Dex") >= 13;
	},
	description: [
		"My attack rolls with Ranged weapons:",
		"\n##Bypass Cover##. Ignore Half Cover and Three-Quarters Cover.",
		"\n##Firing in Melee##. Suffer no Disadvantage when I'm within 5 ft of an enemy.",
		"\n##Long Shots##. Suffer no Disadvantage when used at long range.",
		" [+1 Dexterity]",
	].map(function (n, idx, arr) {
		// Swap 'Firing in Melee' with 'Long Shots' lines on the Printer Friendly sheet
		return typePF && idx === 2 ? arr[3] : typePF && idx === 3 ? arr[2] : n;
	}).join(""),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity score by 1, to a maximum of 20.",
		"***Bypass Cover***. Your ranged attacks with weapons ignore Half Cover and Three-Quarters Cover.",
		"***Firing in Melee***. Being within 5 feet of an enemy doesn't impose Disadvantage on your attack rolls with Ranged weapons.",
		"***Long Shots***. Attacking at long range doesn't impose Disadvantage on your attack rolls with Ranged weapons.",
	],
	scores: [0, 1, 0, 0, 0, 0],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.isRangedWeapon || v.isThrownWeapon) {
					fields.Description += (fields.Description ? "; " : "") + "No Disadv at long range; Ignores \u00BD \x26 \u00BE cover";
				};
			},
			"My attack rolls with Ranged weapons suffer no Disadvantage from being used at long range nor from me being within 5 ft of an enemy. They also ignore Half Cover and Three-Quarters Cover.",
		],
	},
};
FeatsList["shield master"] = {
	name: "Shield Master",
	source: [["PHB24", 207]],
	type: "general",
	prerequisite: "Level 4+, Shield Training",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.shieldProf;
	},
	description: function () {
		var txt = [
			"##Shield Bash##. Once per turn after I hit a creature in 5 ft during the Attack action, I can have it make a DC 10 Str save (8" + (typePF ? " + Str m + " : "+Str+") + "Prof B) or be pushed 5 ft away or knocked Prone.",
			"##Interpose Shield##. As a Reaction when I succeed on a Dex save to halve damage, I can interpose my shield to avoid all the damage.",
		];
		if (typePF) txt.reverse();
		return txt.join("\n") + (typePF ? " [+1 Str]" : " [+1 Strength]");
	}(),
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Str Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength score by 1, to a maximum of 20.",
		"***Shield Bash***. If you attack a creature within 5 feet of you as part of the Attack action and hit with a Melee weapon, you can immediately bash the target with your Shield if it's equipped, forcing the target to make a Strength saving throw (8 plus your Strength modifier and Proficiency Bonus). On a failed save, you either push the target 5 feet from you or cause it to have the Prone condition (your choice). You can use this benefit only once on each of your turns.",
		"***Interpose Shield***. If you're subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you can take a Reaction to take no damage if you succeed on the saving throw and are holding a Shield.",
	],
	scores: [1, 0, 0, 0, 0, 0],
	weaponOptions: [{
		name: "Shield Bash",
		regExpSearch: /^(?=.*shield)(?=.*bash).*$/i,
		source: [["PHB24", 207]],
		ability: 1,
		type: "shield master",
		damage: ["Str save", "", "Shove/Prone"],
		range: "Melee",
		description: "1/turn after Melee weapon hit during Attack action",
		abilitytodamage: false,
		dc: true,
		selectNow: true,
		isNotWeapon: true,
		isAlwaysProf: true,
	}],
	action: [["reaction", "Interpose Shield"]],
};
FeatsList["skill expert"] = {
	name: "Skill Expert",
	source: [["PHB24", 207]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: [
		"I gain proficiency in one skill of my choice.",
		"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
		"Neither are automated. [+1 to one ability score of my choice]",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Skill Proficiency***. You gain proficiency in one skill of your choice.",
		"***Expertise***. Choose one skill in which you have proficiency but lack Expertise. You gain Expertise with that skill.",
	],
	skillstxt: "Proficiency in one skill, and Expertise with one skill I'm proficient with.",
	choices: ["Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"strength": {
		description: [
			"I gain proficiency in one skill of my choice.",
			"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
			"Neither are automated. [+1 Strength]",
		],
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: [
			"I gain proficiency in one skill of my choice.",
			"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
			"Neither are automated. [+1 Dexterity]",
		],
		scores: [0, 1, 0, 0, 0, 0],
	},
	"constitution": {
		description: [
			"I gain proficiency in one skill of my choice.",
			"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
			"Neither are automated. [+1 Constitution]",
		],
		scores: [0, 0, 1, 0, 0, 0],
	},
	"intelligence": {
		description: [
			"I gain proficiency in one skill of my choice.",
			"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
			"Neither are automated. [+1 Intelligence]",
		],
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: [
			"I gain proficiency in one skill of my choice.",
			"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
			"Neither are automated. [+1 Wisdom]",
		],
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: [
			"I gain proficiency in one skill of my choice.",
			"I also gain Expertise in one skill of my choice in which I have proficiency (can be the same skill).",
			"Neither are automated. [+1 Charisma]",
		],
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["skulker"] = {
	name: "Skulker",
	source: [["PHB24", 208]],
	type: "general",
	prerequisite: "Level 4+, Dexterity 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && What("Dex") >= 13;
	},
	description: [
		"##Fog of War##. I have Advantage on Dexterity (Stealth) checks when using the Hide action during combat.",
		"##Sniper##. If I miss an attack while hidden, making the attack doesn't reveal my location.",
		"##Blindsight##. I have Blindsight with a range of 10 ft. [+1 Dexterity]",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity score by 1, to a maximum of 20.",
		"***Blindsight***. You have Blindsight with a range of 10 feet.",
		"***Fog of War***. You exploit the distractions of battle, gaining Advantage on any Dexterity (Stealth) check you make as part of the Hide action during combat.",
		"***Sniper***. If you make an attack roll while hidden and the roll misses, making the attack roll doesn't reveal your location.",
	],
	scores: [0, 1, 0, 0, 0, 0],
	vision: [["Blindsight", 10]],
};
FeatsList["slasher"] = {
	name: "Slasher",
	source: [["PHB24", 208]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Hamstring***. Once per turn when you hit a creature with an attack that deals Slashing damage, you can reduce the Speed of that creature by 10 feet until the start of your next turn.",
		"***Enhanced Critical***. When you score a Critical Hit that deals Slashing damage to a creature, it has Disadvantage on attack rolls until the start of your next turn.",
	],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (/slash/i.test(fields.Damage_Type)) {
					fields.Description += (fields.Description ? "; " : "") + "1/turn target -10 ft Spd till my next SoT, Crit: also Disadv on atks";
				};
			},
			"Attacks that deal Slashing damage get the benefits from the Slasher feat added to their description: Once per turn -10 ft Speed, and on a Critical Hit target gets Disadvantage on attacks. Each effect lasts until the start of my next turn.",
		],
	},
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: "##Hamstring##. Once per turn when I hit a creature with an attack that deals Slashing damage, I can reduce its Speed by 10 ft" + (typePF ? "." : " until the start of my next turn.") +
			"\n##Enhanced Critical##. When I score a Critical Hit that deals Slashing damage to a creature, it gets Disadvantage on attack rolls" + (typePF ? "." : " until the start of my next turn.") +
			(typePF ? "\nEach effect lasts until the start of my next turn." : "") +
			" [+1 Strength]",
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: "##Hamstring##. Once per turn when I hit a creature with an attack that deals Slashing damage, I can reduce its Speed by 10 ft" + (typePF ? "." : " until the start of my next turn.") +
			"\n##Enhanced Critical##. When I score a Critical Hit that deals Slashing damage to a creature, it gets Disadvantage on attack rolls" + (typePF ? "." : " until the start of my next turn.") +
			(typePF ? "\nEach effect lasts until the start of my next turn." : "") +
			" [+1 Dexterity]",
		scores: [0, 1, 0, 0, 0, 0],
	},
};
FeatsList["speedy"] = {
	name: "Speedy",
	source: [["PHB24", 208]],
	type: "general",
	prerequisite: "Level 4+, Dexterity or Constitution 13+",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (What("Dex") >= 13 || What("Con") >= 13);
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Constitution score by 1, to a maximum of 20.",
		"***Speed Increase***. Your Speed increases by 10 feet.",
		"***Dash over Difficult Terrain***. When you take the Dash action on your turn, Difficult Terrain doesn't cost you extra movement for the rest of that turn.",
		"***Agile Movement***. Opportunity Attacks have Disadvantage against you.",
	],
	speed: { allModes: { bonus: "+10" } },
	choices: ["Dexterity", "Constitution"],
	choicesNotInMenu: true,
	"dexterity": {
		description: [
			"##Agile Movement##. Opportunity Attacks have Disadvantage against me.",
			"##Dash over Difficult Terrain##. When I take the Dash action on my turn, Difficult Terrain doesn't cost me extra movement that turn.",
			"##Speed Increase##. I have +10 ft Speed. [+1 Dexterity]",
		],
		scores: [0, 1, 0, 0, 0, 0],
	},
	"constitution": {
		description: [
			"##Agile Movement##. Opportunity Attacks have Disadvantage against me.",
			"##Dash over Difficult Terrain##. When I take the Dash action on my turn, Difficult Terrain doesn't cost me extra movement that turn.",
			"##Speed Increase##. I have +10 ft Speed. [+1 Constitution]",
		],
		scores: [0, 0, 1, 0, 0, 0],
	},
};
var PHB_SpellSniperDescription = [
	"My attack rolls with spells:",
	"##Bypass Cover##. Ignore Half Cover and Three-Quarters Cover.",
	"##Casting in Melee##. Suffer no Disadvantage when I'm within 5 ft of an enemy.",
	"##Increased Range##. Gain +60 ft range if the spell's range is " + (typePF ? "\u226510 ft." : "10 ft or more."),
].map(function (n, idx, arr) {
	// Swap 'Increased Range' with 'Casting in Melee' lines on the Printer Friendly sheet
	return typePF && idx === 2 ? arr[3] : typePF && idx === 3 ? arr[2] : n;
}).join("\n");
FeatsList["spell sniper"] = {
	name: "Spell Sniper",
	source: [["PHB24", 208]],
	type: "general",
	prerequisite: "Level 4+, Spellcasting or Pact Magic Feature",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.isSpellcastingClass;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Bypass Cover***. Your attack rolls for spells ignore Half Cover and Three-Quarters Cover.",
		"***Casting in Melee***. Being within 5 feet of an enemy doesn't impose Disadvantage on your attack rolls with spells.",
		"***Increased Range***. When you cast a spell that has a range of at least 10 feet and requires you to make an attack roll, you can increase the spell's range by 60 feet.",
	],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.isDC && v.isSpell) {
					var name = "spell sniper", addition = "+60";
					var useRange = v.rangeObject ? v.rangeObject : fields.Range;
					var stopFunction = function (sRange, nRangeFT) { return nRangeFT < 10; };
					v.rangeObject = amendRangeObject(useRange, name, addition, stopFunction);
					// Test if something changed
					if (v.rangeObject && v.rangeObject.result !== fields.Range) {
						fields.Range = v.rangeObject.result;
					};
				};
			},
			"My spells and cantrips that require an attack roll and have a range of 10 ft or more gain +60 ft range.",
			700,
		],
		spellAdd: [
			function (spellKey, spellObj, spName) {
				if ( !spellObj.psionic && /spell at(tac)?k/i.test(spellObj.description + spellObj.descriptionFull) && /^(?!.*(S:|rad|touch|self|cone|cube)).*\d+([.,]\d+)?.?(f.{0,2}t|m).*$/i.test(spellObj.range) ) {
					var name = "spell sniper", addition = "+60";
					var useRange = spellObj.rangeObject ? spellObj.rangeObject : spellObj.range;
					var stopFunction = function (sRange, nRangeFT) { return nRangeFT < 10; };
					spellObj.rangeObject = amendRangeObject(useRange, name, addition, stopFunction);
					// Test if something changed
					if (spellObj.rangeObject && spellObj.rangeObject.result !== spellObj.range) {
						spellObj.range = spellObj.rangeObject.result;
						return true;
					};
				};
			},
			"My spells and cantrips that require an attack roll and have a range of 10 ft or more gain +60 ft range.",
			700,
		],
	},
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: PHB_SpellSniperDescription + " [+1 Intelligence]",
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: PHB_SpellSniperDescription + " [+1 Wisdom]",
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: PHB_SpellSniperDescription + " [+1 Charisma]",
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["telekinetic"] = {
	name: "Telekinetic",
	source: [["PHB24", 208]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Minor Telekinesis***. You learn the *Mage Hand* spell. You can cast it without Verbal or Somatic components, you can make the spectral hand Invisible, and its range and the distance it can be away from you both increase by 30 feet when you cast it. The spell's spellcasting ability is the ability increased by this feat.",
		"***Telekinetic Shove***. As a Bonus Action, you can telekinetically shove one creature you can see within 30 feet of yourself. When you do so, the target must succeed on a Strength saving throw (8 plus the ability modifier of the score increased by this feat and your Proficiency Bonus) or be moved 5 feet toward or away from you.",
	],
	action: [["bonus action", "Telekinetic Shove"]],
	spellcastingBonus: [{
		name: "Mage Hand",
		spells: ["mage hand"],
		selection: ["mage hand"],
	}],
	spellChanges: {
		"mage hand": {
			components: "",
			range: "60 ft",
			description: "(in)visible hand does simple task, carry \u226410lb; Act: control again \x26 move 30ft; ends if recast/out range",
			changes: "I can cast *Mage Hand* without Verbal or Somatic components, can make the spectral hand Invisible, and can the range and distance it can be away from me increases by +30 ft.",
		},
	},
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: (typePF ? "" : "##Minor Telekinesis##. ") + "I know the Mage Hand cantrip, can cast it without components, can make it invisible, and with +30 ft range. Intelligence is my spellcasting ability for it. " +
			(typePF ? "" : "##Telekinetic Shove##. ") + "As a Bonus Action, I can have one creature I can see within 30 ft make a Strength save (vs this feat's spell save DC) or move it 5 ft from or towards me. [+1 Int]",
		spellcastingAbility: 4,
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: (typePF ? "" : "##Minor Telekinesis##. ") + "I know the Mage Hand cantrip, can cast it without components, can make it invisible, and with +30 ft range. Wisdom is my spellcasting ability for it. " +
			(typePF ? "" : "##Telekinetic Shove##. ") + "As a Bonus Action, I can have one creature I can see within 30 ft make a Strength save (vs this feat's spell save DC) or move it 5 ft from or towards me. [+1 Wis]",
		spellcastingAbility: 5,
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: (typePF ? "" : "##Minor Telekinesis##. ") + "I know the Mage Hand cantrip, can cast it without components, can make it invisible, and with +30 ft range. Charisma is my spellcasting ability for it. " +
			(typePF ? "" : "##Telekinetic Shove##. ") + "As a Bonus Action, I can have one creature I can see within 30 ft make a Strength save (vs this feat's spell save DC) or move it 5 ft from or towards me. [+1 Cha]",
		spellcastingAbility: 6,
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["telepathic"] = {
	name: "Telepathic",
	source: [["PHB24", 208]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Telepathic Utterance***. You can speak telepathically to any creature you can see within 60 feet of yourself. Your telepathic utterances are in a language you know, and the creature understands you only if it knows that language. Your communication doesn't give the creature the ability to respond to you telepathically.",
		"***Detect Thoughts***. You always have the *Detect Thoughts* spell prepared. You can cast it without a spell slot or spell components, and you must finish a Long Rest before you can cast it in this way again. You can also cast it using spell slots you have of the appropriate level. Your spellcasting ability for the spell is the ability increased by this feat.",
	],
	spellcastingBonus: [{
		name: "Detect Thoughts",
		spells: ["detect thoughts"],
		selection: ["detect thoughts"],
		firstCol: "oncelr+markedbox",
	}],
	spellChanges: {
		"detect thoughts": {
			components: "(V,S,M)",
			changes: "My Telepathic feat allows me to cast *Detect Thoughts* once per Long Rest without requiring a spell slot or components, or by using a spell slot to cast it with components as normal.",
		},
	},
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: (typePF ? "" : "##Telepathic Utterance##. ") + "I can telepathically speak to a creature I can see within 60 ft in a language I know, but they can't respond telepathically. I always have ##Detect Thoughts## prepared. I can cast it once per Long Rest without a spell slot or components and by expending a spell slot as normal. Intelligence is my spellcasting ability for it. [+1 Int]",
		spellcastingAbility: 4,
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: (typePF ? "" : "##Telepathic Utterance##. ") + "I can telepathically speak to a creature I can see within 60 ft in a language I know, but they can't respond telepathically. I always have ##Detect Thoughts## prepared. I can cast it once per Long Rest without a spell slot or components and by expending a spell slot as normal. Wisdom is my spellcasting ability for it. [+1 Wis]",
		spellcastingAbility: 5,
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: (typePF ? "" : "##Telepathic Utterance##. ") + "I can telepathically speak to a creature I can see within 60 ft in a language I know, but they can't respond telepathically. I always have ##Detect Thoughts## prepared. I can cast it once per Long Rest without a spell slot or components and by expending a spell slot as normal. Charisma is my spellcasting ability for it. [+1 Cha]",
		spellcastingAbility: 6,
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["war caster"] = {
	name: "War Caster",
	source: [["PHB24", 209]],
	type: "general",
	prerequisite: "Level 4+, Spellcasting or Pact Magic Feature",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && v.isSpellcastingClass;
	},
	description: "I have Advantage on Con saves to maintain ##Concentration##. I can do ##Somatic components## even when I have weapons or a Shield in both hands. ##Reactive Spell##. instead of an Opportunity Attack when a creature leaves my reach, I can cast a spell on it, a spell with a one action casting time that targets only that creature.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Concentration***. You have Advantage on Constitution saving throws that you make to maintain Concentration.",
		"***Reactive Spell***. When a creature provokes an Opportunity Attack from you by leaving your reach, you can take a Reaction to cast a spell at the creature rather than making an Opportunity Attack. The spell must have a casting time of one action and must target only that creature.",
		"***Somatic Components***. You can perform the Somatic components of spells even when you have weapons or a Shield in one or both hands.",
	],
	action: [["reaction", "Reactive Spell"]],
	savetxt: { text: "**Adv on** Con (Concentration) saves" },
	choices: ["Intelligence", "Wisdom", "Charisma"],
	choicesNotInMenu: true,
	"intelligence": {
		description: "I have Advantage on Con saves to maintain ##Concentration##. I can " + (typePF ? "do" : "perform") + " ##Somatic components## " + (typePF ? "" : "of spells ") + "even when I have weapons or a Shield in both hands. ##Reactive Spell##. instead of an Opportunity Attack when a creature leaves my reach, I can cast a spell on it, a spell with a one action casting time that targets only that creature." + (typePF ? "" : " [+1 Intelligence]"),
		scores: [0, 0, 0, 1, 0, 0],
	},
	"wisdom": {
		description: "I have Advantage on Con saves to maintain ##Concentration##. I can " + (typePF ? "do" : "perform") + " ##Somatic components## " + (typePF ? "" : "of spells ") + "even when I have weapons or a Shield in both hands. ##Reactive Spell##. instead of an Opportunity Attack when a creature leaves my reach, I can cast a spell on it, a spell with a one action casting time that targets only that creature." + (typePF ? "" : " [+1 Wisdom]"),
		scores: [0, 0, 0, 0, 1, 0],
	},
	"charisma": {
		description: "I have Advantage on Con saves to maintain ##Concentration##. I can " + (typePF ? "do" : "perform") + " ##Somatic components## " + (typePF ? "" : "of spells ") + "even when I have weapons or a Shield in both hands. ##Reactive Spell##. instead of an Opportunity Attack when a creature leaves my reach, I can cast a spell on it, a spell with a one action casting time that targets only that creature." + (typePF ? "" : " [+1 Charisma]"),
		scores: [0, 0, 0, 0, 0, 1],
	},
};
FeatsList["weapon master"] = {
	name: "Weapon Master",
	source: [["PHB24", 209]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) { return v.characterLevel >= 4; },
	description: 'I gain mastery with one Simple or Martial weapon. Whenever I finish a Long Rest, I can change my choice. Use 2nd page "Choose Feature" button to select this. [+1 Strength or Dexterity]',
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity score by 1, to a maximum of 20.",
		"***Mastery Property***. Your training with weapons allows you to use the mastery property of one kind of Simple or Martial weapon of your choice, provided you have proficiency with it. Whenever you finish a Long Rest, you can change the kind of weapon to another eligible kind.",
	],
	bonusClassExtrachoices: [{
		"class": "fighter",
		"feature": "weapon mastery",
		"bonus": 1,
	}],
	choices: ["Strength", "Dexterity"],
	choicesNotInMenu: true,
	"strength": {
		description: 'I gain mastery with one Simple or Martial weapon. Whenever I finish a Long Rest, I can change my choice. Use 2nd page "Choose Feature" button to select this. [+1 Strength]',
		scores: [1, 0, 0, 0, 0, 0],
	},
	"dexterity": {
		description: 'I gain mastery with one Simple or Martial weapon. Whenever I finish a Long Rest, I can change my choice. Use 2nd page "Choose Feature" button to select this. [+1 Dexterity]',
		scores: [0, 1, 0, 0, 0, 0],
	},
};
// Fighting Style feats
FeatsList["blind fighting"] = {
	name: "Blind Fighting",
	source: [["PHB24", 209]],
	type: "fighting style",
	description: "I have Blindsight with a range of 10 ft.",
	descriptionFull: "You have Blindsight with a range of 10 feet.",
	vision: [["Blindsight", 10]],
};
FeatsList["dueling"] = {
	name: "Dueling",
	source: [["PHB24", 209]],
	type: "fighting style",
	description: "When I'm holding a Melee weapon in one hand and no other weapons, I gain a +2 bonus to damage rolls with that weapon.",
	descriptionClassFeature: desc("I add +2 to damage rolls when wielding a Melee weapon in one hand and no other weapons."),
	descriptionFull: "When you're holding a Melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon.",
	calcChanges: {
		atkCalc: [
			function (fields, v, output) {
				for (var i = 1; i <= FieldNumbers.actions; i++) {
					if (/off.hand.attack/i.test(What("Bonus Action " + i))) return;
				};
				if (v.isMeleeWeapon && !/((^|[^+-]\b)2|\btwo).?hand(ed)?s?\b/i.test(fields.Description)) output.extraDmg += 2;
			},
			"When I'm holding a Melee weapon in one hand and no other weapons, I gain a +2 bonus to damage rolls with that weapon. This condition will always be false if the bonus action 'Off-hand Attack' exists.",
		],
	},
};
FeatsList["interception"] = {
	name: "Interception",
	source: [["PHB24", 209]],
	type: "fighting style",
	description: "As a Reaction when a creature I can see hits another creature within 5 ft of me with an attack, I can reduce the damage dealt by 1d10+2 (1d10 plus my Proficiency Bonus). I must be holding a Shield or a Simple or Martial weapon to do this.",
	calculate: 'var profB = Number(How("Proficiency Bonus")); var profBonusStr = profB > 0 ? "+" + profB : profB === 0 ? "" : profB; event.value = event.value.replace(/1d10([+-]\\d+)?/, "1d10" + profBonusStr);',
	descriptionClassFeature: desc("As a Reaction when a creature I can see hits another within 5 ft of me, I can use a Shield or Simple/Martial weapon I'm holding to reduce the damage done by 1d10 + Prof" + (typePF ? "iciency" : "") + " Bonus."),
	descriptionFull: "When a creature you can see hits another creature within 5 feet of you with an attack roll, you can take a Reaction to reduce the damage dealt to the target by 1d10 plus your Proficiency Bonus. You must be holding a Shield or a Simple or Martial weapon to use this Reaction.",
	action: [["reaction", "Interception Fighting Style"]],
};
FeatsList["protection"] = {
	name: "Protection",
	source: [["PHB24", 209]],
	type: "fighting style",
	description: "As a Reaction when a creature I can see attacks a target other than me within 5 ft of me, I can interpose my Shield if I'm holding one. This imposes Disadvantage to the triggering attack and all other attacks against the target until the start of my next turn while I stay within 5 ft of the target.",
	descriptionClassFeature: desc("As a Reaction when a creature I can see attacks a creature within 5 ft of me, I can use a shield I'm holding to impose Disadv" + (typePF ? "antage" : "") + " on this and attacks " + (typePF ? "against" : "vs") + " them until my next turn starts."),
	descriptionFull: "When a creature you can see attacks a target other than you that is within 5 feet of you, you can take a Reaction to interpose your Shield if you're holding one. You impose Disadvantage on the triggering attack roll and all other attack rolls against the target until the start of your next turn if you remain within 5 feet of the target.",
	action: [["reaction", "Protection Fighting Style"]],
};
FeatsList["thrown weapon fighting"] = {
	name: "Thrown Weapon Fighting",
	source: [["PHB24", 210]],
	type: "fighting style",
	description: "I add +2 to the damage roll when I hit with a ranged attack roll using a weapon that has the Thrown property.",
	descriptionClassFeature: desc("I add +2 damage to ranged attacks made with weapons with the Thrown property."),
	descriptionFull: "When you hit with a ranged attack roll using a weapon that has the Thrown property, you gain a +2 bonus to the damage roll.",
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.isThrownWeapon && v.isMeleeWeapon) {
					fields.Description += (fields.Description ? "; " : "") + "+2 damage when thrown";
				};
			},
			"I deal +2 damage when I hit a ranged attack made with a thrown weapon.",
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isThrownWeapon && !v.isMeleeWeapon) {
					output.extraDmg += 2;
				};
			},
			"",
		],
	},
};
FeatsList["unarmed fighting"] = {
	name: "Unarmed Fighting",
	source: [["PHB24", 210]],
	type: "fighting style",
	description: "My Unarmed Strikes deal 1d6 damage instead of 1. If I'm not holding any weapons or a Shield when I make the attack roll, the d6 becomes a d8. At the start of each of my turns, I can deal 1d4 Bludgeoning damage to one creature Grappled by me.",
	descriptionClassFeature: desc([
		"My unarmed strikes deal 1d6 damage, or 1d8 when I'm not holding any weapons or Shield.",
		"At the start of my turn, I can deal 1d4 Bludgeoning damage to a creature I'm Grappling.",
	]),
	descriptionFull: [
		"When you hit with your Unarmed Strike and deal damage, you can deal Bludgeoning damage equal to 1d6 plus your Strength modifier instead of the normal damage of an Unarmed Strike. If you aren't holding any weapons or a Shield when you make the attack roll, the d6 becomes a d8.",
		"At the start of each of your turns, you can deal 1d4 Bludgeoning damage to one creature Grappled by you.",
	],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.baseWeaponName == "unarmed strike") {
					if (fields.Damage_Die == 1 || fields.Damage_Die == "1d4") fields.Damage_Die = "1d6";
					fields.Description += (fields.Description ? "; " : "") + "Versatile (d8)";
				};
			},
			"My unarmed strikes deal 1d6 damage instead of 1, which increases to 1d8 if I'm not holding any weapons or a Shield when I make the attack roll.",
			1,
		],
	},
};
// Epic Boons feats
FeatsList["boon of energy resistance"] = {
	name: "Boon of Energy Resistance",
	source: [["PHB24", 210]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) { return v.characterLevel >= 19; },
	description: "I gain ##Resistance## to two non-physical damage types, which I can change after a Long Rest. ##Energy Redirection##. As a Reaction when I take these types of damage, I can have a creature I can see within 60 ft make a DC 13 Dex save (8" + (typePF ? "+Con mod+Prof B" : " + Con mod + Prof Bonus") + "), or take 2d12+0 (Con mod) damage of the same type.",
	calculate: 'var conMod = Number(What("Con Mod")); var dc = 8 + conMod + Number(How("Proficiency Bonus")); var conModStr = conMod > 0 ? "+" + conMod : conMod === 0 ? "" : conMod; event.value = event.value.replace(/DC \\d+/, "DC " + dc).replace(/2d12([+-]\\d+)?/, "2d12" + conModStr);',
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Energy Resistances***. You gain Resistance to two of the following damage types of your choice: Acid, Cold, Fire, Lightning, Necrotic, Poison, Psychic, Radiant, or Thunder. Whenever you finish a Long Rest, you can change your choices.",
		"***Energy Redirection***. When you take damage of one of the types chosen for the Energy Resistances benefit, you can take a Reaction to direct damage of the same type toward another creature you can see within 60 feet of yourself that isn't behind Total Cover. If you do so, that creature must succeed on a Dexterity saving throw (8 plus your Constitution modifier and Proficiency Bonus) or take damage equal to 2d12 plus your Constitution modifier.",
	],
	action: [["reaction", "Energy Redirection"]],
};
FeatsList["boon of fortitude"] = {
	name: "Boon of Fortitude",
	source: [["PHB24", 210]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: "My Hit Point maximum increases by 40. When I regain Hit Points, I can add my Constitution modifier to the amount of HP regained. Once I've regained these additional HP, I can't do so again until the start of my next turn.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Fortified Health***. Your Hit Point maximum increases by 40. In addition, whenever you regain Hit Points, you can regain additional Hit Points equal to your Constitution modifier. Once you've regained these additional Hit Points, you can't do so again until the start of your next turn.",
	],
	calcChanges: {
		hp: function (totalHD, HDobj, prefix) { return [40, "Boon of Fortitude"]; },
	},
};
FeatsList["boon of recovery"] = {
	name: "Boon of Recovery",
	source: [["PHB24", 211]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Last Stand##. Once per Long Rest when I would be reduced to 0 HP, I can instead drop to 1 HP and regain half my max HP.",
		"n##Recover Vitality##. I have a pool of ten d10s, which replenish after a Long Rest. As a Bonus Action, I can expend and roll a number of dice from this pool to regain HP.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Last Stand***. When you would be reduced to 0 Hit Points, you can drop to 1 Hit Point instead and regain a number of Hit Points equal to half your Hit Point maximum. Once you use this benefit, you can't use it again until you finish a Long Rest.",
		"***Recover Vitality***. You have a pool of ten d10s. As a Bonus Action, you can expend dice from the pool, roll those dice, and regain a number of Hit Points equal to the roll's total. You regain all the expended dice when you finish a Long Rest.",
	],
	action: [["bonus action", "Recover Vitality"]],
	extraLimitedFeatures: [{
		name: "Last Stand",
		usages: 1,
		recovery: "Long Rest",
	}, {
		name: "Recover Vitality (d10)",
		usages: 10,
		recovery: "Long Rest",
	}],
};
FeatsList["boon of skill"] = {
	name: "Boon of Skill",
	source: [["PHB24", 211]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) { return v.characterLevel >= 19; },
	description: "I gain proficiency in all skills and Expertise in one skill of my choice.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***All-Around Adept***. You gain proficiency in all skills.",
		"***Expertise***. Choose one skill in which you lack Expertise. You gain Expertise in that skill.",
	],
	skills: ["Acrobatics", "Animal Handling", "Arcana", "Athletics", "Deception", "History", "Insight", "Intimidation", "Investigation", "Medicine", "Nature", "Perception", "Performance", "Persuasion", "Religion", "Sleight of Hand", "Stealth", "Survival"],
	skillstxt: "I gain proficiency in all skills and Expertise in one skill of my choice.",
};
FeatsList["boon of speed"] = {
	name: "Boon of Speed",
	source: [["PHB24", 211]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) { return v.characterLevel >= 19; },
	description: "##Escape Artist##. As a Bonus Action, I can take the Disengage action, which also ends the Grappled condition on me.\n##Quickness##. My Speed increases by 30 ft.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Escape Artist***. As a Bonus Action, you can take the Disengage action, which also ends the Grappled condition on you.",
		"***Quickness***. Your Speed increases by 30 feet.",
	],
	speed: { allModes: { bonus: "+30" } },
	action: [["bonus action", "Escape Artist (Disengage \x26 Escape Grapple)"]],
};

[ // Add ability score choices to the epic boons
	{ key: "boon of energy resistance", bAddNameAbbreviations: true, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of fortitude", bAddNameAbbreviations: true },
	{ key: "boon of recovery", bAddNameAbbreviations: true, bAddDescriptionAbbreviations: true },
	{ key: "boon of skill" },
	{ key: "boon of speed" },
].forEach(function (entry) {
	addAbilityScoreChoicesToFeat(FeatsList[entry[0]], false, 30, entry[1], entry[2]);
	if (entry.iScoresMaximum === undefined) entry.iScoresMaximum = 30;
	addAbilityScoreChoicesToFeat(FeatsList[entry.key], entry.abilities, entry.iScoresMaximum, entry.bAddNameAbbreviations, entry.bAddDescriptionAbbreviations);
});


// Weapons (cantrips not in the free rules)
WeaponsList["mind sliver"] = {
	regExpSearch: /^(?=.*mind)(?=.*sliver).*$/i,
	name: "Mind Sliver",
	source: [["PHB24", 298]],
	list: "spell",
	ability: 6,
	type: "Cantrip",
	damage: ["C", 6, "psychic"],
	range: "60 ft",
	description: "Int save to avoid; Target has -1d4 on next save before my next turn ends",
	abilitytodamage: false,
	dc: true,
};
WeaponsList["thorn whip"] = {
	regExpSearch: /^(?=.*thorn)(?=.*whip).*$/i,
	name: "Thorn Whip",
	source: [["PHB24", 333]],
	list: "spell",
	ability: 5,
	type: "Cantrip",
	damage: ["C", 6, "piercing"],
	range: "Melee, 30 ft",
	description: "Melee spell attack; Pull up to Large target up to 10 ft closer",
	abilitytodamage: false,
};
WeaponsList["thunderclap"] = {
	regExpSearch: /thunderclap/i,
	name: "Thunderclap",
	source: [["PHB24", 333]],
	list: "spell",
	ability: 6,
	type: "Cantrip",
	damage: ["C", 6, "thunder"],
	range: "5-ft radius",
	description: "Con save to avoid; All creatures in area; Audible in 100 ft",
	abilitytodamage: false,
	dc: true,
};
WeaponsList["toll the dead"] = {
	regExpSearch: /^(?=.*toll)(?=.*dead).*$/i,
	name: "Toll the Dead",
	source: [["PHB24", 334]],
	list: "spell",
	ability: 5,
	type: "Cantrip",
	damage: ["C", 12, "necrotic"],
	range: "60 ft",
	description: "Wis save to avoid; If target is at full HP, d8 instead of d12 damage",
	abilitytodamage: false,
	dc: true,
};
WeaponsList["word of radiance"] = {
	regExpSearch: /^(?=.*word)(?=.*radiance).*$/i,
	name: "Word of Radiance",
	source: [["PHB24", 343]],
	list: "spell",
	ability: 5,
	type: "Cantrip",
	damage: ["C", 6, "radiant"],
	range: "5-ft radius",
	description: "Con save to avoid; Only chosen creatures I can see are affected",
	abilitytodamage: false,
	dc: true,
};

// Spells
SpellsList["arcane gate"] = {
	name: "Arcane Gate",
	classes: ["sorcerer", "warlock", "wizard"],
	source: [["PHB24", 242]],
	reqLoS: true,
	level: 6,
	school: "Conj",
	time: "Act",
	range: "500 ft",
	components: "V,S",
	duration: "Conc, 10 min",
	description: "Two portals up to 500 ft apart filled with opaque mist; teleport any between; Bns change orientation",
	descriptionFull: [
		"You create linked teleportation portals. Choose two Large, unoccupied spaces on the ground that you can see, one space within range and the other one within 10 feet of you. A circular portal opens in each of those spaces and remains for the duration.",
		"The portals are two-dimensional glowing rings filled with mist that blocks sight. They hover inches from the ground and are perpendicular to it.",
		"A portal is open on only one side (you choose which). Anything entering the open side of a portal exits from the open side of the other portal as if the two were adjacent to each other. As a Bonus Action, you can change the facing of the open sides.",
	],
};
SpellsList["arcane vigor"] = {
	name: "Arcane Vigor",
	classes: ["artificer", "sorcerer", "wizard"],
	source: [["PHB24", 242]],
	level: 2,
	school: "Abjur",
	time: "Bns",
	range: "Self",
	components: "V,S",
	duration: "Instantaneous",
	description: "Expend and roll up to 2+1/SL unused Hit Dice; Heal roll + spellcasting ability modifier in HP",
	descriptionFull: [
		"You tap into your life force to heal yourself. Roll one or two of your unexpended Hit Point Dice, and regain a number of Hit Points equal to the roll's total plus your spellcasting ability modifier. Those dice are then expended.",
		UsingHigherLvl + "The number of unexpended Hit Dice you can roll increases by one for each spell slot level above 2.",
	],
};
SpellsList["armor of agathys"] = {
	name: "Armor of Agathys",
	classes: ["warlock"],
	source: [["PHB24", 243]],
	level: 1,
	school: "Abjur",
	time: "Bns",
	range: "Self",
	components: "V,S,M",
	compMaterial: "A shard of blue glass",
	duration: "1 h",
	description: "5+5/SL temp HP; crea that hit me with melee atk take 5+5/SL Cold dmg; spell ends if 0 temp HP left",
	descriptionShorter: "5+5/SL temp HP; melee attackers vs me take 5+5/SL Cold dmg; spell ends if 0 temp HP",
	descriptionFull: [
		"Protective magical frost surrounds you. You gain 5 Temporary Hit Points. If a creature hits you with a melee attack roll before the spell ends, the creature takes 5 Cold damage. The spell ends early if you have no Temporary Hit Points.",
		UsingHigherLvl + "The Temporary Hit Points and the Cold damage both increase by 5 for each spell slot level above 1.",
	],
};
SpellsList["arms of hadar"] = {
	name: "Arms of Hadar",
	classes: ["warlock"],
	source: [["PHB24", 243]],
	level: 1,
	school: "Conj",
	time: "Act",
	range: "S:10-ft rad",
	components: "V,S",
	duration: "Instantaneous",
	save: "Str",
	description: "All crea in range 2d6+1d6/SL Necrotic dmg; save halves; on failed save no reactions until next turn",
	descriptionFull: [
		"Invoking Hadar, you cause tendrils to erupt from yourself. Each creature in a 10-foot Emanation originating from you makes a Strength saving throw. On a failed save, a target takes 2d6 Necrotic damage and can't take Reactions until the start of its next turn. On a successful save, a target takes half as much damage only.",
		UsingHigherLvl + "The damage increases by 1d6 for each spell slot level above 1.",
	],
};
SpellsList["aura of purity"] = {
	name: "Aura of Purity",
	classes: ["cleric", "paladin"],
	source: [["PHB24", 244]],
	level: 4,
	school: "Abjur",
	time: "Act",
	range: "S:30-ft rad",
	components: "V",
	duration: "Conc, 10 min",
	description: "Me \x26 allies resist Poison dmg, Adv on saves vs blind, charm, deaf, fright, paralysis, poison, and stun",
	descriptionFull: "An aura radiates from you in a 30-foot Emanation for the duration. While in the aura, you and your allies have Resistance to Poison damage and Advantage on saving throws to avoid or end effects that include the Blinded, Charmed, Deafened, Frightened, Paralyzed, Poisoned, or Stunned condition.",
};
SpellsList["aura of vitality"] = {
	name: "Aura of Vitality",
	classes: ["cleric", "druid", "paladin"],
	source: [["PHB24", 244]],
	level: 3,
	school: "Abjur",
	time: "Act",
	range: "S:30-ft rad",
	components: "V",
	duration: "Conc, 1 min",
	description: "On cast and at the start of each of my turns, 1 creature in aura heals 2d6 HP",
	descriptionFull: "An aura radiates from you in a 30-foot Emanation for the duration. When you create the aura and at the start of each of your turns while it persists, you can restore 2d6 Hit Points to one creature in it.",
};
SpellsList["banishing smite"] = {
	name: "Banishing Smite",
	classes: ["paladin"],
	source: [["PHB24", 245]],
	level: 5,
	school: "Conj",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting a creature with a Melee weapon or an Unarmed Strike",
	range: "Self",
	components: "V",
	duration: "Conc, 1 min",
	description: "Cast on melee wea hit; +5d10 Force dmg; if this brings target HP\u226450, banished until spell ends",
	descriptionFull: "The target hit by the attack roll takes an extra 5d10 Force damage from the attack. If the attack reduces the target to 50 Hit Points or fewer, the target must succeed on a Charisma saving throw or be transported to a harmless demiplane for the duration. While there, the target has the Incapacitated condition. When the spell ends, the target reappears in the space it left or in the nearest unoccupied space if that space is occupied.",
	dynamicDamageBonus: {
		multipleDmgMoments: false,
	},
};
SpellsList["beast sense"] = {
	name: "Beast Sense",
	classes: ["druid", "ranger"],
	source: [["PHB24", 245]],
	ritual: true,
	level: 2,
	school: "Div",
	time: "Act",
	range: "Touch",
	components: "S",
	duration: "Conc, 1 h",
	description: "Use 1 willing Beast's senses as well as my own for the duration",
	descriptionFull: "You touch a willing Beast. For the duration, you can perceive through the Beast's senses as well as your own. When perceiving through the Beast's senses, you benefit from any special senses it has.",
};
SpellsList["blade ward"] = {
	name: "Blade Ward",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["PHB24", 247]],
	level: 0,
	school: "Abjur",
	time: "Act",
	range: "Self",
	components: "V,S",
	duration: "Conc, 1 min",
	description: "Creatures subtract 1d4 from attack rolls made against me for the duration",
	descriptionFull: ["Whenever a creature makes an attack roll against you before the spell ends, the attacker subtracts 1d4 from the attack roll."],
};
SpellsList["blinding smite"] = {
	name: "Blinding Smite",
	classes: ["paladin"],
	source: [["PHB24", 247]],
	level: 3,
	school: "Evoc",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting a creature with a Melee weapon or an Unarmed Strike",
	range: "Self",
	components: "V",
	duration: "1 min",
	save: "Con",
	description: "Cast on melee wea hit; +3d8+1d8/SL Radiant dmg and Blinded; save at end of its turns to stop",
	descriptionFull: [
		"The target hit by the strike takes an extra 3d8 Radiant damage from the attack, and the target has the Blinded condition until the spell ends. At the end of each of its turns, the Blinded target makes a Constitution saving throw, ending the spell on itself on a success.",
		UsingHigherLvl + "The extra damage increases by 1d8 for each spell slot level above 3.",
	],
	dynamicDamageBonus: { multipleDmgMoments: false },
};
SpellsList["circle of power"] = {
	name: "Circle of Power",
	classes: ["artificer", "cleric", "paladin", "wizard"],
	source: [["PHB24", 250]],
	level: 5,
	school: "Abjur",
	time: "Act",
	range: "S:30-ft rad",
	components: "V",
	duration: "Conc, 10 min",
	description: "While in aura, me \x26 allies Adv on saves vs magical effects; if save would half dmg, we take no dmg",
	descriptionFull: "An aura radiates from you in a 30-foot Emanation for the duration. While in the aura, you and your allies have Advantage on saving throws against spells and other magical effects. When an affected creature makes a saving throw against a spell or magical effect that allows a save to take only half damage, it takes no damage if it succeeds on the save.",
};
SpellsList["cloud of daggers"] = {
	name: "Cloud of Daggers",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["PHB24", 251]],
	level: 2,
	school: "Conj",
	time: "Act",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A sliver of glass",
	duration: "Conc, 1 min",
	description: "5-ft cube all in it on cast/enter/end 4d4+2d4/SL Slashing dmg; Act to teleport cube 30 ft",
	descriptionFull: [
		"You conjure spinning daggers in a 5-foot Cube centered on a point within range. Each creature in that area takes 4d4 Slashing damage. A creature also takes this damage if it enters the Cube or ends its turn there or if the Cube moves into its space. A creature takes this damage only once per turn.",
		"On your later turns, you can take a Magic action to teleport the Cube up to 30 feet.",
		UsingHigherLvl + "The damage increases by 2d4 for each spell slot level above 2.",
	],
};
SpellsList["compelled duel"] = {
	name: "Compelled Duel",
	classes: ["paladin"],
	source: [["PHB24", 252]],
	reqLoS: true,
	level: 1,
	school: "Ench",
	time: "Bns",
	range: "30 ft",
	components: "V",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "1 crea save or Dis atk vs not-me, can't move >30ft away; ends if ally dmg, I atk other or move >30ft",
	descriptionFull: [
		"You try to compel a creature into a duel. One creature that you can see within range makes a Wisdom saving throw. On a failed save, the target has Disadvantage on attack rolls against creatures other than you, and it can't willingly move to a space that is more than 30 feet away from you.",
		"The spell ends if you make an attack roll against a creature other than the target, if you cast a spell on an enemy other than the target, if an ally of yours damages the target, or if you end your turn more than 30 feet away from the target.",
	],
};
SpellsList["conjure barrage"] = {
	name: "Conjure Barrage",
	classes: ["ranger"],
	source: [["PHB24", 254]],
	reqLoS: true,
	level: 3,
	school: "Conj",
	time: "Act",
	range: "S:60-ft cone",
	components: "V,S,M\u0192",
	compMaterial: "A Melee or Ranged weapon worth at least 1 CP",
	duration: "Instantaneous",
	save: "Dex",
	description: "Conjure more of held weapon (or its ammo); any creatures in area 5d8+1d8/SL Force dmg; save half",
	descriptionFull: [
		"You brandish the weapon used to cast the spell and conjure similar spectral weapons (or ammunition appropriate to the weapon) that launch forward and then disappear. Each creature of your choice that you can see in a 60-foot Cone makes a Dexterity saving throw, taking 5d8 Force damage on a failed save or half as much damage on a successful one.",
		UsingHigherLvl + "The damage increases by 1d8 for each spell slot level above 3.",
	],
};
SpellsList["conjure volley"] = {
	name: "Conjure Volley",
	classes: ["ranger"],
	source: [["PHB24", 255]],
	reqLoS: true,
	level: 5,
	school: "Conj",
	time: "Act",
	range: "150 ft",
	components: "V,S,M\u0192",
	compMaterial: "A Melee or Ranged weapon worth at least 1 CP",
	duration: "Instantaneous",
	save: "Dex",
	description: "Volley falls in 40-ft rad 20-ft high cylinder; any seen creatures in it take 8d8 Force dmg; save halves",
	descriptionFull: "You brandish the weapon used to cast the spell and choose a point within range. Hundreds of similar spectral weapons (or ammunition appropriate to the weapon) fall in a volley and then disappear. Each creature of your choice that you can see in a 40-foot-radius, 20-foot-high Cylinder centered on that point makes a Dexterity saving throw. A creature takes 8d8 Force damage on a failed save or half as much damage on a successful one.",
};
SpellsList["cordon of arrows"] = {
	name: "Cordon of Arrows",
	classes: ["ranger"],
	source: [["PHB24", 258]],
	level: 2,
	school: "Trans",
	time: "Act",
	range: "Touch",
	components: "V,S,M\u2020",
	compMaterial: "Four or more arrows or bolts",
	duration: "8 h",
	save: "Dex",
	description: "4+2/SL ammo in space; undesignated crea enter/end in 30 ft: 1 ammo atk, save or 2d4 Piercing dmg",
	descriptionShorter: "4+2/SL ammo; undesignated crea enter/end in 30 ft: 1 ammo atk, save or 2d4 Piercing dmg",
	descriptionFull: [
		"You touch up to four nonmagical Arrows or Bolts and plant them in the ground in your space. Until the spell ends, the ammunition can't be physically uprooted, and whenever a creature other than you enters a space within 30 feet of the ammunition for the first time on a turn or ends its turn there, one piece of ammunition flies up to strike it. The creature must succeed on a Dexterity saving throw or take 2d4 Piercing damage. The piece of ammunition is then destroyed. The spell ends when none of the ammunition remains planted in the ground.",
		"When you cast this spell, you can designate any creatures you choose, and the spell ignores them.",
		UsingHigherLvl + "The amount of ammunition that can be affected increases by two for each spell slot level above 2.",
	],
};
SpellsList["crown of madness"] = {
	name: "Crown of Madness",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["PHB24", 259]],
	reqLoS: true,
	level: 2,
	school: "Ench",
	time: "Act",
	range: "120 ft",
	components: "V,S",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "1 Humanoid save or Charmed \x26 melee atk chosen crea before move; Act to keep; repeat save turn end",
	descriptionFull: [
		"One creature that you can see within range must succeed on a Wisdom saving throw or have the Charmed condition for the duration. The creature succeeds automatically if it isn't Humanoid.",
		"A spectral crown appears on the Charmed target's head, and it must use its action before moving on each of its turns to make a melee attack against a creature other than itself that you mentally choose. The target can act normally on its turn if you choose no creature or if no creature is within its reach. The target repeats the save at the end of each of its turns, ending the spell on itself on a success.",
		"On your later turns, you must take the Magic action to maintain control of the target, or the spell ends.",
	],
};
SpellsList["crusader's mantle"] = {
	name: "Crusader's Mantle",
	classes: ["paladin"],
	source: [["PHB24", 259]],
	level: 3,
	school: "Evoc",
	time: "Act",
	range: "S:30-ft rad",
	components: "V",
	duration: "Conc, 1 min",
	description: "Allies within the aura and I deal +1d4 Radiant dmg with weapons and unarmed strikes",
	descriptionFull: "You radiate a magical aura in a 30-foot Emanation. While in the aura, you and your allies each deal an extra 1d4 Radiant damage when hitting with a weapon or an Unarmed Strike.",
};
SpellsList["destructive wave"] = {
	name: "Destructive Wave",
	classes: ["paladin"],
	source: [["PHB24", 261]],
	level: 5,
	school: "Evoc",
	time: "Act",
	range: "S:30-ft rad",
	components: "V",
	duration: "Instantaneous",
	save: "Con",
	description: "Any crea 5d6 Thunder dmg \x26 5d6 Radiant or Necrotic dmg \x26 knocked prone; save halves, not prone",
	descriptionShorter: "Any crea 5d6 Thunder dmg \x26 5d6 Radiant or Necrotic dmg \x26 prone; save half, not prone",
	descriptionFull: "Destructive energy ripples outward from you in a 30-foot Emanation. Each creature you choose in the Emanation makes a Constitution saving throw. On a failed save, a target takes 5d6 Thunder damage and 5d6 Radiant or Necrotic damage (your choice) and has the Prone condition. On a successful save, a target takes half as much damage only.",
	dynamicDamageBonus: {
		allDmgTypesSingleMoment: true,
		multipleDmgTypes: {
			dmgTypes: ["radiant", "necrotic"],
			inDescriptionAs: "Radiant or Necrotic",
		},
	},
};
SpellsList["elemental weapon"] = {
	name: "Elemental Weapon",
	classes: ["artificer", "druid", "paladin", "ranger"],
	source: [["PHB24", 267]],
	level: 3,
	school: "Trans",
	time: "Act",
	range: "Touch",
	components: "V,S",
	duration: "Conc, 1 h",
	description: "Nonmagical to +1 wea \x26 +1d4 Acid/Cold/Fire/Lightn./Thunder dmg; SL5: +2/+2d4, SL7: +3/+3d4",
	descriptionShorter: "+1 wea \x26 +1d4 Acid/Cold/Fire/Lightning/Thunder dmg; SL5: +2/+2d4, SL7: +3/+3d4",
	descriptionFull: [
		"A nonmagical weapon you touch becomes a magic weapon. Choose one of the following damage types: Acid, Cold, Fire, Lightning, or Thunder. For the duration, the weapon has a +1 bonus to attack rolls and deals an extra 1d4 damage of the chosen type when it hits.",
		UsingHigherLvl + "If you use a level 5-6 spell slot, the bonus to attack rolls increases to +2, and the extra damage increases to 2d4. If you use a level 7+ spell slot, the bonus increases to +3, and the extra damage increases to 3d4.",
	],
	dynamicDamageBonus: {
		multipleDmgTypes: {
			dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
			inDescriptionAs: "Acid/Cold/Fire/Lightning/Thunder|Acid/Cold/Fire/Lightn\./Thunder",
		},
	},
};
SpellsList["feign death"] = {
	name: "Feign Death",
	classes: ["bard", "cleric", "druid", "wizard"],
	source: [["PHB24", 271]],
	ritual: true,
	level: 3,
	school: "Necro",
	time: "Act",
	range: "Touch",
	components: "V,S,M",
	compMaterial: "A pinch of graveyard dirt",
	duration: "1 h",
	description: "Willing crea looks dead: Blinded, Incapacitated, speed 0, resist. all dmg but Psychic, Poisoned immune",
	descriptionFull: [
		"You touch a willing creature and put it into a cataleptic state that is indistinguishable from death.",
		"For the duration, the target appears dead to outward inspection and to spells used to determine the target's status. The target has the Blinded and Incapacitated conditions, and its Speed is 0.",
		"The target also has Resistance to all damage except Psychic damage, and it has Immunity to the Poisoned condition.",
	],
};
SpellsList["fount of moonlight"] = {
	name: "Fount of Moonlight",
	classes: ["bard", "druid"],
	source: [["PHB24", 277]],
	level: 4,
	school: "Evoc",
	time: "Act",
	range: "Self",
	components: "V,S",
	duration: "Conc, 10 min",
	save: "Con",
	description: "Radiant dmg resistance; melee atk +2d6 Radiant dmg; 20-ft rad bright/20-ft dim light; Reaction below",
	descriptionShorter: "Radiant resistance; melee atk +2d6 Radiant dmg; 20-ft bright/20-ft dim light; React below",
	descriptionFull: [
		"A cool light wreathes your body for the duration, emitting Bright Light in a 20-foot radius and Dim Light for an additional 20 feet.",
		"Until the spell ends, you have Resistance to Radiant damage, and your melee attacks deal an extra 2d6 Radiant damage on a hit.",
		"In addition, immediately after you take damage from a creature you can see within 60 feet of yourself, you can take a Reaction to force the creature to make a Constitution saving throw. On a failed save, the creature has the Blinded condition until the end of your next turn.",
	],
	dependencies: ["fount of moonlight-1-reaction"],
	withoutDependencies: {
		description: "Radiant resist; melee atk +2d6 Radiant dmg; 60ft React vis. crea dmg me: save or Blind to my next EoT",
		descriptionShorter: "Radiant resist; melee atk+2d6 Radiant dmg; 60ft React vis. crea dmg me: save or Blind to EoT",
	},
};
SpellsList["fount of moonlight-1-reaction"] = {
	name: "Fount of Moonlight: Reaction",
	nameShort: "Fount of Moon: reaction", // capitalized Reacton doesn't fit
	classes: ["bard", "druid"],
	source: [["PHB24", 277]],
	reqLoS: true,
	level: 4,
	school: "Evoc",
	time: "React",
	range: "60 ft",
	components: "option",
	duration: "My next EoT",
	save: "Con",
	description: "Reaction if crea I can see within 60 ft damages me: save or Blinded until the end of my next turn",
	descriptionFull: [
		"Immediately after you take damage from a creature you can see within 60 feet of yourself, you can take a Reaction to force the creature to make a Constitution saving throw. On a failed save, the creature has the Blinded condition until the end of your next turn.",
		"This is an option of the *Fount of Moonlight* spell, see the line above for its full description.",
	],
	dynamicDamageBonus: {
		doNotProcess: true, // sheet makes mistake because "damage" comes after a numerical
	},
};
SpellsList["friends"] = {
	name: "Friends",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["PHB24", 277]],
	reqLoS: true,
	level: 0,
	school: "Ench",
	time: "Act",
	range: "10 ft",
	components: "S,M",
	compMaterial: "Some makeup",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "1 humanoid save or Charmed; once/24h; ends if dmged or if I atk, dmg, force save a crea; knows after",
	descriptionFull: [
		"You magically emanate a sense of friendship toward one creature you can see within range. The target must succeed on a Wisdom saving throw or have the Charmed condition for the duration. The target succeeds automatically if it isn't a Humanoid, if you're fighting it, or if you have cast this spell on it within the past 24 hours.",
		"The spell ends early if the target takes damage or if you make an attack roll, deal damage, or force anyone to make a saving throw. When the spell ends, the target knows it was Charmed by you.",
	],
};
SpellsList["grasping vine"] = {
	name: "Grasping Vine",
	classes: ["druid", "ranger"],
	source: [["PHB24", 280]],
	reqLoS: true,
	level: 4,
	school: "Conj",
	time: "Bns",
	range: "60 ft",
	components: "V,S",
	duration: "Conc, 1 min",
	description: "Place vine; at cast/Bns: 30 ft melee spell atk: 4d8 Bludg. dmg, pull \u226430 ft, \u2264Huge Grappled (1+1/SL)",
	descriptionShorter: "Place vine; cast/Bns: 30 ft melee spell atk: 4d8 Bludg. dmg, pull \u226430 ft, Grappled (1+1/SL)",
	descriptionFull: [
		"You conjure a vine that sprouts from a surface in an unoccupied space that you can see within range. The vine lasts for the duration.",
		"Make a melee spell attack against a creature within 30 feet of the vine. On a hit, the target takes 4d8 Bludgeoning damage and is pulled up to 30 feet toward the vine; if the target is Huge or smaller, it has the Grappled condition (escape DC equal to your spell save DC). The vine can grapple only one creature at a time, and you can cause the vine to release a Grappled creature (no action required).",
		"As a Bonus Action on your later turns, you can repeat the attack against a creature within 30 feet of the vine.",
		UsingHigherLvl + "The number of creatures the vine can grapple increases by one for each spell slot level above 4.",
	],
};
SpellsList["hail of thorns"] = {
	name: "Hail of Thorns",
	classes: ["ranger"],
	source: [["PHB24", 283]],
	level: 1,
	school: "Conj",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting a creature with a Ranged weapon",
	range: "Self",
	components: "V",
	duration: "Instantaneous",
	save: "Dex",
	description: "Cast on ranged wea hit: target and all crea in 5 ft take 1d10+1d10/SL Piercing dmg; save halves",
	descriptionFull: [
		"As you hit the creature, this spell creates a rain of thorns that sprouts from your Ranged weapon or ammunition. The target of the attack and each creature within 5 feet of it make a Dexterity saving throw, taking 1d10 Piercing damage on a failed save or half as much damage on a successful one.",
		UsingHigherLvl + "The damage increases by 1d10 for each spell slot level above 1.",
	],
};
/*
	Hunger of Hadar doesn't behave correctly with `genericSpellDmgEdit`,
	if adding a bonus that matches both damage types (Cold and Acid) and not
	restricted to a single roll. There is no setting to prevent both damage types
	getting the bonus added.,
	However, no official feature allows for adding damage to multiple rolls of a spell.
*/
SpellsList["hunger of hadar"] = {
	name: "Hunger of Hadar",
	classes: ["warlock"],
	source: [["PHB24", 286]],
	level: 3,
	school: "Conj",
	time: "Act",
	range: "150 ft",
	components: "V,S,M",
	compMaterial: "A pickled tentacle",
	duration: "Conc, 1 min",
	save: "Dex",
	description: "20-ft rad all in area Blinded; start in: 2d6 Cold dmg; end in: save or 2d6 Acid dmg; +1d6/SL one type",
	descriptionShorter: "20-ft rad all in: Blinded; start: 2d6 Cold dmg; end save or 2d6 Acid dmg; +1d6/SL one type",
	descriptionFull: [
		"You open a gateway to the Far Realm, a region infested with unspeakable horrors. A 20-foot-radius Sphere of Darkness appears, centered on a point within range and lasting for the duration. The Sphere is Difficult Terrain, and it is filled with strange whispers and slurping noises, which can be heard up to 30 feet away. No light, magical or otherwise, can illuminate the area, and creatures fully within it have the Blinded condition.",
		"Any creature that starts its turn in the area takes 2d6 Cold damage. Any creature that ends its turn there must succeed on a Dexterity saving throw or take 2d6 Acid damage from otherworldly tentacles.",
		UsingHigherLvl + "The Cold or Acid damage (your choice) increases by 1d6 for each spell slot level above 3.",
	],
};
SpellsList["jallarzi's storm of radiance"] = {
	name: "Jallarzi's Storm of Radiance",
	nameShort: "J's Storm of Radiance",
	nameAlt: "Storm of Radiance",
	classes: ["warlock", "wizard"],
	source: [["PHB24", 289]],
	reqLoS: true,
	level: 5,
	school: "Evoc",
	time: "Act",
	range: "120 ft",
	components: "V,S,M",
	compMaterial: "A pinch of phosphorus",
	duration: "Conc, 1 min",
	save: "Con",
	description: "10\xD740ft all cast/enter/end 2d10+1d10/SL Radiant \x26 again Thunder dmg; save \xBD; all in Blind \x26 Deaf",
	descriptionMetric: "3\xD712m all cast/enter/end 2d10+1d10/SL Radiant \x26 again Thunder dmg; save \xBD; all in Blind \x26 Deaf",
	descriptionShorter: "10\xD740ft all cast/enter/end 2d10+1d10/SL Radiant \x26 Thndr dmg; save \xBD; all in blind, deaf",
	descriptionShorterMetric: "3\xD712m all cast/enter/end 2d10+1d10/SL Radiant \x26 Thndr dmg; save \xBD; all in blind, deaf",
	descriptionFull: [
		"You unleash a storm of flashing light and raging thunder in a 10-foot-radius, 40-foot-high Cylinder centered on a point you can see within range. While in this area, creatures have the Blinded and Deafened conditions, and they can't cast spells with a Verbal component.",
		"When the storm appears, each creature in it makes a Constitution saving throw, taking 2d10 Radiant damage and 2d10 Thunder damage on a failed save or half as much damage on a successful one. A creature also makes this save when it enters the spell's area for the first time on a turn or ends its turn there. A creature makes this save only once per turn.",
		UsingHigherLvl + "The Radiant and Thunder damage increase by 1d10 for each spell slot level above 5.",
	],
	dynamicDamageBonus: {
		multipleDmgTypes: {
			dmgTypes: ["radiant", "thunder"],
			inDescriptionAs: "Radiant \x26 again Thunder dmg|Radiant \x26 Thndr dmg",
		},
	},
};
SpellsList["lightning arrow"] = {
	name: "Lightning Arrow",
	classes: ["ranger"],
	source: [["PHB24", 292]],
	level: 3,
	school: "Trans",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting or missing a target with a ranged attack using a weapon",
	range: "Self",
	components: "V,S",
	duration: "Instantaneous",
	save: "Dex",
	description: "After rngd wea atk: 4d8+1d8/SL Lightn. dmg, miss half; all in 10ft 2d8+1d8/SL Lightn. dmg, save \xBD",
	descriptionShorter: "Aftr rng wea atk: 4d8+1d8/SL Lightn. dmg, miss half; 10ft all 2d8+1d8/SL Lightn. dmg, save \xBD",
	descriptionFull: [
		"As your attack hits or misses the target, the weapon or ammunition you're using transforms into a lightning bolt. Instead of taking any damage or other effects from the attack, the target takes 4d8 Lightning damage on a hit or half as much damage on a miss. Each creature within 10 feet of the target then makes a Dexterity saving throw, taking 2d8 Lightning damage on a failed save or half as much damage on a successful one.",
		"The weapon or ammunition then returns to its normal form.",
		UsingHigherLvl + "The damage for both effects of the spell increases by 1d8 for each spell slot level above 3.",
	],
	dynamicDamageBonus: {
		multipleDmgMoments: false,
		skipDmgGroupIfNotMultiple: /(atk .*?lightn\. dmg.*?)/i,
	},
};
SpellsList["mind sliver"] = {
	name: "Mind Sliver",
	classes: ["sorcerer", "warlock", "wizard"],
	source: [["PHB24", 298]],
	reqLoS: true,
	level: 0,
	school: "Ench",
	time: "Act",
	range: "60 ft",
	components: "V",
	duration: "Instantaneous",
	save: "Int",
	description: "1 crea save or 1d6 Psychic dmg \x26 -1d4 on first save before my next EoT; +1d6 at CL 5, 11, \x26 17",
	descriptionCantripDie: "1 crea save or `CD`d6 Psychic dmg and -1d4 on first saving throw before my next turn ends",
	descriptionFull: [
		"You try to temporarily sliver the mind of one creature you can see within range. The target must succeed on an Intelligence saving throw or take 1d6 Psychic damage and subtract 1d4 from the next saving throw it makes before the end of your next turn.",
		CantripUpgrade + "The damage increases by 1d6 when you reach levels 5 (2d6), 11 (3d6), and 17 (4d6).",
	],
};
SpellsList["power word fortify"] = {
	name: "Power Word Fortify",
	classes: ["bard", "cleric"],
	source: [["PHB24", 306]],
	reqLoS: true,
	level: 7,
	school: "Ench",
	time: "Act",
	range: "60 ft",
	components: "V",
	duration: "Instantaneous",
	description: "Divide 120 Temporary HP equally among up to 6 visible creatures in range",
	descriptionFull: ["You fortify up to six creatures you can see within range. The spell bestows 120 Temporary Hit Points, which you divide among the spell's recipients."],
};
SpellsList["staggering smite"] = {
	name: "Staggering Smite",
	classes: ["paladin"],
	source: [["PHB24", 320]],
	level: 4,
	school: "Ench",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting a creature with a Melee weapon or an Unarmed Strike",
	range: "Self",
	components: "V",
	duration: "Instantaneous",
	save: "Wis",
	description: "Cast on melee wea hit; +4d6+1d6/SL Psychic dmg; target save or Stunned until my next EoT",
	descriptionFull: [
		"The target takes an extra 4d6 Psychic damage from the attack, and the target must succeed on a Wisdom saving throw or have the Stunned condition until the end of your next turn.",
		UsingHigherLvl + "The extra damage increases by 1d6 for each spell slot level above 4.",
	],
};
SpellsList["steel wind strike"] = {
	name: "Steel Wind Strike",
	classes: ["ranger", "wizard"],
	source: [["PHB24", 320]],
	reqLoS: true,
	level: 5,
	school: "Conj",
	time: "Act",
	range: "30 ft",
	components: "S,M\u0192",
	compMaterial: "A Melee weapon worth 1+ SP",
	duration: "Instantaneous",
	description: "Melee spell atk vs 5 visible creature for each 6d10 Force dmg; after, I teleport next to 1 target",
	descriptionFull: [
		"You flourish the weapon used in the casting and then vanish to strike like the wind. Choose up to five creatures you can see within range. Make a melee spell attack against each target. On a hit, a target takes 6d10 Force damage.",
		"You then teleport to an unoccupied space you can see within 5 feet of one of the targets.",
	],
	dynamicDamageBonus: { multipleDmgMoments: true },
};
SpellsList["summon aberration"] = {
	name: "Summon Aberration",
	classes: ["warlock", "wizard"],
	source: [["PHB24", 322]],
	reqLoS: true,
	level: 4,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A pickled tentacle and an eyeball in a platinum-inlaid vial worth 400+ GP",
	duration: "Conc, 1 h",
	description: "Chosen Aberrant spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (400gp)",
	descriptionFull: [
		"You call forth an aberrant spirit. It manifests in an unoccupied space that you can see within range and uses the **Aberrant Spirit** stat block. When you cast the spell, choose Beholderkin, Mind Flayer, or Slaad. The creature resembles an Aberration of that kind, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, it shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon beast"] = {
	name: "Summon Beast",
	classes: ["druid", "ranger"],
	source: [["PHB24", 322]],
	reqLoS: true,
	level: 2,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A feather, tuft of fur, and fish tail inside a gilded acorn worth 200+ GP",
	duration: "Conc, 1 h",
	description: "Chosen Bestial Spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (200gp)",
	descriptionFull: [
		"You call forth a bestial spirit. It manifests in an unoccupied space that you can see within range and uses the **Bestial Spirit** stat block. When you cast the spell, choose an environment: Air, Land, or Water. The creature resembles an animal of your choice that is native to the chosen environment, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon celestial"] = {
	name: "Summon Celestial",
	classes: ["cleric", "paladin"],
	source: [["PHB24", 323]],
	reqLoS: true,
	level: 5,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A reliquary worth 500+ GP",
	duration: "Conc, 1 h",
	description: "Chosen Celestial Spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (500gp)",
	descriptionFull: [
		"You call forth a Celestial spirit. It manifests in an angelic form in an unoccupied space that you can see within range and uses the **Celestial Spirit** stat block. When you cast the spell, choose Avenger or Defender. Your choice determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon construct"] = {
	name: "Summon Construct",
	classes: ["artificer", "wizard"],
	source: [["PHB24", 324]],
	reqLoS: true,
	level: 4,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A lockbox worth 400+ GP",
	duration: "Conc, 1 h",
	description: (typePF ? "C" : "c") + "hosen Construct " + (typePF ? "S" : "s") + "pirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (400gp)",
	descriptionFull: [
		"You call forth the spirit of a Construct. It manifests in an unoccupied space that you can see within range and uses the **Construct Spirit** stat block. When you cast the spell, choose a material: Clay, Metal, or Stone. The creature resembles an animate statue (you determine the appearance) made of the chosen material, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon elemental"] = {
	name: "Summon Elemental",
	classes: ["druid", "ranger", "wizard"],
	source: [["PHB24", 325]],
	reqLoS: true,
	level: 4,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "Air, a pebble, ash, and water inside a gold-inlaid vial worth 400+ GP",
	duration: "Conc, 1 h",
	description: (typePF ? "C" : "c") + "hosen Elemental " + (typePF ? "S" : "s") + "pirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (400gp)",
	descriptionFull: [
		"You call forth an Elemental spirit. It manifests in an unoccupied space that you can see within range and uses the **Elemental Spirit** stat block. When you cast the spell, choose an element: Air, Earth, Fire, or Water. The creature resembles a bipedal form wreathed in the chosen element, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon fey"] = {
	name: "Summon Fey",
	classes: ["druid", "ranger", "warlock", "wizard"],
	source: [["PHB24", 326]],
	reqLoS: true,
	level: 3,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A gilded flower worth 300+ GP",
	duration: "Conc, 1 h",
	description: "Chosen Fey Spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (300gp)",
	descriptionFull: [
		"You call forth a Fey spirit. It manifests in an unoccupied space that you can see within range and uses the **Fey Spirit** stat block. When you cast the spell, choose a mood: Fuming, Mirthful, or Tricksy. The creature resembles a Fey creature of your choice marked by the chosen mood, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon fiend"] = {
	name: "Summon Fiend",
	classes: ["warlock", "wizard"],
	source: [["PHB24", 326]],
	reqLoS: true,
	level: 6,
	school: "Conj",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A bloody vial worth 600+ GP",
	duration: "Conc, 1 h",
	description: "Chosen Fiend Spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (600gp)",
	descriptionFull: [
		"You call forth a fiendish spirit. It manifests in an unoccupied space that you can see within range and uses the **Fiendish Spirit** stat block. When you cast the spell, choose Demon, Devil, or Yugoloth. The creature resembles a Fiend of the chosen type, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["summon undead"] = {
	name: "Summon Undead",
	classes: ["warlock", "wizard"],
	source: [["PHB24", 328]],
	reqLoS: true,
	level: 3,
	school: "Necro",
	time: "Act",
	range: "90 ft",
	components: "V,S,M\u0192",
	compMaterial: "A gilded skull worth 300+ GP",
	duration: "Conc, 1 h",
	description: "Chosen Undead Spirit; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B (300gp)",
	descriptionFull: [
		"You call forth an Undead spirit. It manifests in an unoccupied space that you can see within range and uses the **Undead Spirit** stat block. When you cast the spell, choose the creature's form: Ghostly, Putrid, or Skeletal. The spirit resembles an Undead creature with the chosen form, which determines certain details in its stat block. The creature disappears when it drops to 0 Hit Points or when the spell ends.",
		"The creature is an ally to you and your allies. In combat, the creature shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
SpellsList["swift quiver"] = {
	name: "Swift Quiver",
	classes: ["ranger"],
	source: [["PHB24", 329]],
	level: 5,
	school: "Trans",
	time: "Bns",
	range: "Self",
	components: "V,S,M\u0192",
	compMaterial: "A Quiver worth 1+ GP",
	duration: "Conc, 1 min",
	description: "At cast \x26 Bns after: attack twice with weapon that uses arrows or bolts; spell creates nonmagical ammo",
	descriptionFull: "When you cast the spell and as a Bonus Action until it ends, you can make two attacks with a weapon that fires Arrows or Bolts, such as a Longbow or a Light Crossbow. The spell magically creates the ammunition needed for each attack. Each Arrow or Bolt created by the spell deals damage like a nonmagical piece of ammunition of its kind and disintegrates immediately after it hits or misses.",
};
SpellsList["synaptic static"] = {
	name: "Synaptic Static",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["PHB24", 330]],
	level: 5,
	school: "Ench",
	time: "Act",
	range: "120 ft",
	components: "V,S",
	duration: "Instantaneous",
	save: "Int",
	description: "20-ft rad all save or 8d6 Psychic dmg, 1 min -1d6 on atk/chk/conc save; save half only; redo save EoT",
	descriptionShorter: "20ft rad all save or 8d6+1d8 Psychic dmg, 1 min -1d6 to atks/check/conc save; save \xBD only; EoT save",
	descriptionFull: [
		"You cause psychic energy to erupt at a point within range. Each creature in a 20-foot-radius Sphere centered on that point makes an Intelligence saving throw, taking 8d6 Psychic damage on a failed save or half as much damage on a successful one.",
		"On a failed save, a target also has muddled thoughts for 1 minute. During that time, it subtracts 1d6 from all its attack rolls and ability checks, as well as any Constitution saving throws to maintain Concentration. The target makes an Intelligence saving throw at the end of each of its turns, ending the effect on itself on a success.",
	],
};
SpellsList["tasha's bubbling cauldron"] = {
	name: "Tasha's Bubbling Cauldron",
	nameAlt: "Bubbling Cauldron",
	nameShort: "T's Bubbling Cauldron",
	classes: ["warlock", "wizard"],
	source: [["PHB24", 330]],
	level: 6,
	school: "Conj",
	time: "Act",
	range: "5 ft",
	components: "V,S,M\u0192",
	compMaterial: "A gilded ladle worth 500+ GP",
	duration: "10 min",
	description: "Conjure immobile pot with spell mod of (un)common potion; Bns to take 1, lasting till recast (500 gp)",
	descriptionFull: [
		"You conjure a claw-footed cauldron filled with bubbling liquid. The cauldron appears in an unoccupied space on the ground within 5 feet of you and lasts for the duration. The cauldron can't be moved and disappears when the spell ends, along with the bubbling liquid inside it.",
		"The liquid in the cauldron duplicates the properties of a Common or an Uncommon potion of your choice (such as a *Potion of Healing*). As a Bonus Action, you or an ally can reach into the cauldron and withdraw one potion of that kind. The potion is contained in a vial that disappears when the potion is consumed. The cauldron can produce a number of these potions equal to your spellcasting ability modifier (minimum 1). When the last of these potions is withdrawn from the cauldron, the cauldron disappears, and the spell ends.",
		"Potions obtained from the cauldron that aren't consumed disappear when you cast this spell again.",
	],
};
SpellsList["telepathy"] = {
	name: "Telepathy",
	classes: ["wizard"],
	source: [["PHB24", 331]],
	level: 8,
	school: "Div",
	time: "Act",
	range: "Unlimited",
	components: "V,S,M",
	compMaterial: "A pair of linked silver rings",
	duration: "24 h",
	description: "1 familiar willing crea \x26 I telepathic link; share \x26 understand words, images, sounds and sensory info",
	descriptionFull: [
		"You create a telepathic link between yourself and a willing creature with which you are familiar. The creature can be anywhere on the same plane of existence as you. The spell ends if you or the target are no longer on the same plane.",
		"Until the spell ends, you and the target can instantly share words, images, sounds, and other sensory messages with each other through the link, and the target recognizes you as the creature it is communicating with. The spell enables a creature to understand the meaning of your words and any sensory messages you send to it.",
	],
};
SpellsList["thorn whip"] = {
	name: "Thorn Whip",
	classes: ["artificer", "druid"],
	source: [["PHB24", 333]],
	level: 0,
	school: "Trans",
	time: "Act",
	range: "30 ft",
	components: "V,S,M",
	compMaterial: "The stem of a plant with thorns",
	duration: "Instantaneous",
	description: "Melee spell atk for 1d6 Piercing dmg \x26 can pull \u2264Large crea up to 10 ft closer; +1d6 at CL 5, 11, \x26 17",
	descriptionShorter: "Melee spell atk for 1d6 Piercing dmg \x26 pull \u2264Large crea up to 10 ft closer; +1d6 at CL 5, 11, 17",
	descriptionCantripDie: "Melee spell atk for `CD`d6 Piercing dmg and can pull up to Large crea up to 10 ft closer",
	descriptionFull: [
		"You create a vine-like whip covered in thorns that lashes out at your command toward a creature in range. Make a melee spell attack against the target. On a hit, the target takes 1d6 Piercing damage, and if it is Large or smaller, you can pull it up to 10 feet closer to you.",
		CantripUpgrade + "The damage increases by 1d6 when you reach levels 5 (2d6), 11 (3d6), and 17 (4d6).",
	],
};
SpellsList["thunderclap"] = {
	name: "Thunderclap",
	classes: ["artificer", "bard", "druid", "sorcerer", "warlock", "wizard"],
	source: [["PHB24", 333]],
	level: 0,
	school: "Evoc",
	time: "Act",
	range: "S:5-ft rad",
	components: "S",
	duration: "Instantaneous",
	save: "Con",
	description: "All creatures but me save or 1d6 Thunder dmg; 100-ft rad audible; +1d6 at CL 5, 11, and 17",
	descriptionCantripDie: "All creatures but me save or `CD`d6 Thunder dmg; 100-ft rad audible",
	descriptionFull: [
		"Each creature in a 5-foot Emanation originating from you must succeed on a Constitution saving throw or take 1d6 Thunder damage. The spell's thunderous sound can be heard up to 100 feet away.",
		CantripUpgrade + "The damage increases by 1d6 when you reach levels 5 (2d6), 11 (3d6), and 17 (4d6).",
	],
};
SpellsList["thunderous smite"] = {
	name: "Thunderous Smite",
	classes: ["paladin"],
	source: [["PHB24", 334]],
	level: 1,
	school: "Evoc",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting a target with a Melee weapon or an Unarmed Strike",
	range: "Self",
	components: "V",
	duration: "Instantaneous",
	save: "Str",
	description: "Cast on melee wea hit; +2d6+1d6/SL Thunder dmg; save or 10 ft push \x26 Prone; audible in 300" + (typePF ? " " : "") + "ft",
	descriptionFull: [
		"Your strike rings with thunder that is audible within 300 feet of you, and the target takes an extra 2d6 Thunder damage from the attack. Additionally, if the target is a creature, it must succeed on a Strength saving throw or be pushed 10 feet away from you and have the Prone condition.",
		UsingHigherLvl + "The damage increases by 1d6 for each spell slot level above 1.",
	],
};
SpellsList["toll the dead"] = {
	name: "Toll the Dead",
	classes: ["cleric", "warlock", "wizard"],
	source: [["PHB24", 334]],
	reqLoS: true,
	level: 0,
	school: "Necro",
	time: "Act",
	range: "60 ft",
	components: "V,S",
	duration: "Instantaneous",
	save: "Wis",
	description: "1 crea save or 1d12 Necrotic dmg (d8 if full HP); bell audible in 10 ft; +1d12/1d8 at CL 5, 11, \x26 17",
	descriptionShorter: "1 crea save or 1d12 Necrotic dmg (d8 not d12 if full HP); bell audible 10ft; +1d at CL 5, 11, 17",
	descriptionCantripDie: "1 crea save or `CD`d12 Necrotic damage (d8 not d12 if at full HP); bell audible in 10 ft",
	descriptionFull: [
		"You point at one creature you can see within range, and the single chime of a dolorous bell is audible within 10 feet of the target. The target must succeed on a Wisdom saving throw or take 1d8 Necrotic damage. If the target is missing any of its Hit Points, it instead takes 1d12 Necrotic damage.",
		CantripUpgrade + "The damage increases by one die when you reach levels 5 (2d8 or 2d12), 11 (3d8 or 3d12), and 17 (4d8 or 4d12).",
	],
};
SpellsList["witch bolt"] = {
	name: "Witch Bolt",
	classes: ["sorcerer", "warlock", "wizard"],
	source: [["PHB24", 343]],
	level: 1,
	school: "Evoc",
	time: "Act",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A twig struck by lightning",
	duration: "Conc, 1 min",
	description: "Rngd atk 2d12+1d12/SL Lightn. dmg; rnds after: Bns 1d12 Lightn. dmg; end: out of range/total cover",
	descriptionShorter: "Rngd atk 2d12+1d12/SL Lightn. dmg; Bns 1d12 Lightn. dmg; end: out of range/total cover",
	descriptionFull: [
		"A beam of crackling energy lances toward a creature within range, forming a sustained arc of lightning between you and the target. Make a ranged spell attack against it. On a hit, the target takes 2d12 Lightning damage.",
		"On each of your subsequent turns, you can take a Bonus Action to deal 1d12 Lightning damage to the target automatically, even if the first attack missed.",
		"The spell ends if the target is ever outside the spell's range or if it has Total Cover from you.",
		UsingHigherLvl + "The initial damage increases by 1d12 for each spell slot level above 1.",
	],
	dynamicDamageBonus: {
		multipleDmgMoments: false,
		extraDmgGroupsSameType: /(Bns )(.*?)( Lightn. dmg)/i, // WERKT DIT???
	},
};
SpellsList["word of radiance"] = {
	name: "Word of Radiance",
	classes: ["cleric"],
	source: [["PHB24", 343]],
	reqLoS: true,
	level: 0,
	school: "Evoc",
	time: "Act",
	range: "S:5-ft rad",
	components: "V,M",
	compMaterial: "A sunburst token",
	duration: "Instantaneous",
	save: "Con",
	description: "Any creature save or 1d6 Radiant damage; +1d6 at CL 5, 11, and 17",
	descriptionCantripDie: "Any creature save or `CD`d6 Radiant damage",
	descriptionFull: [
		"Burning radiance erupts from you in a 5-foot Emanation. Each creature of your choice that you can see in it must succeed on a Constitution saving throw or take 1d6 Radiant damage.",
		CantripUpgrade + "The damage increases by 1d6 when you reach levels 5 (2d6), 11 (3d6), and 17 (4d6).",
	],
};
SpellsList["wrathful smite"] = {
	name: "Wrathful Smite",
	classes: ["paladin"],
	source: [["PHB24", 343]],
	level: 1,
	school: "Necro",
	time: "Bns",
	timeFull: "Bonus Action, which you take immediately after hitting a creature with a Melee weapon or an Unarmed Strike",
	range: "Self",
	components: "V",
	duration: "1 min",
	save: "Wis",
	description: "Cast on melee wea hit; +1d6 Necrotic dmg and save or Frightened; repeat save EoT to end",
	descriptionFull: [
		"The target takes an extra 1d6 Necrotic damage from the attack, and it must succeed on a Wisdom saving throw or have the Frightened condition until the spell ends. At the end of each of its turns, the Frightened target repeats the save, ending the spell on itself on a success.",
		UsingHigherLvl + "The damage increases by 1d6 for each spell slot level above 1.",
	],
};
SpellsList["yolande's regal presence"] = {
	name: "Yolande's Regal Presence",
	nameShort: "Y's Regal Presence",
	classes: ["bard", "wizard"],
	source: [["PHB24", 343]],
	reqLoS: true,
	level: 5,
	school: "Ench",
	time: "Act",
	range: "S:10-ft rad",
	components: "V,S,M",
	compMaterial: "A miniature tiara",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "Any crea cast/enter/end 4d6 Psychic dmg, Prone, and can push it up to 10 ft away; save half dmg only",
	descriptionShorter: "Any crea cast/enter/end 4d6 Psychic dmg, Prone, can push it up to 10 ft; save half dmg only",
	descriptionFull: "You surround yourself with unearthly majesty in a 10-foot Emanation. Whenever the Emanation enters the space of a creature you can see and whenever a creature you can see enters the Emanation or ends its turn there, you can force that creature to make a Wisdom saving throw. On a failed save, the target takes 4d6 Psychic damage and has the Prone condition, and you can push it up to 10 feet away. On a successful save, the target takes half as much damage only. A creature makes this save only once per turn.",
};

/** Create the Aberrant Sorcerer's "Psionic Spells" feature description
 * This can only be done after all the spells have been defined
 */
(function () {
	var subclass = ClassSubList[PHB_AberrantSorcerer];
	var extraSpells = subclass.features.subclassfeature3.spellcastingExtra;
	var feature = subclass.features.subclassfeature3["psionic spells"];
	feature.description = levels.map(function (n) {
		var maxSpellLvl = Math.min(9, Math.ceil(n / 2));
		var spells = extraSpells.filter(function (spell) {
			return SpellsList[spell] && SpellsList[spell].level <= maxSpellLvl;
		}).map(function (spell) {
			return "*" + SpellsList[spell].name + "*";
		});
		return desc(formatLineList("I know the following spells:", spells) + ".");
	});
})();

// pub_20241112_DMG.js
// This file adds material from the 2024 Dungeon Master's Guide that isn't in the SRD v5.2.1 to MPMB's Character Record Sheet for 5.5e

SourceList["DMG24"] = {
	name: "2024 Dungeon Master's Guide",
	abbreviation: "DMG'24",
	group: "Primary Sources",
	url: "https://marketplace.dndbeyond.com/core-rules/3710000",
	date: "2024/11/12",
};

// Supernatural Gifts
// Supernatural Gifts - Blessings
FeatsList["blessing of magic resistance"] = {
	name: "Blessing of Magic Resistance",
	source: [["DMG24", 98]],
	type: "supernatural gift (blessing)",
	description: "I have Advantage on saving throws against spells and other magical effects.",
	descriptionFull: "You have Advantage on saving throws against spells and other magical effects.",
	savetxt: { adv_vs: ["spells", "magical effects"] },
};
FeatsList["blessing of health"] = {
	name: "Blessing of Health",
	source: [["DMG24", 98]],
	type: "supernatural gift (blessing)",
	description: "My Constitution score increases by 2, up to a maximum of 22.",
	descriptionFull: "Your Constitution score increases by 2, up to a maximum of 22.",
	scores: [0, 0, 2, 0, 0, 0],
	scoresMaxLimited: [0, 0, 22, 0, 0, 0],
};
FeatsList["blessing of protection"] = {
	name: "Blessing of Protection",
	source: [["DMG24", 99]],
	type: "supernatural gift (blessing)",
	description: "I gain a +1 bonus to AC and saving throws.",
	descriptionFull: "You gain a +1 bonus to AC and saving throws.",
	extraAC: { mod: 1, misc: true },
	addMod: [{
		type: "save",
		field: "all",
		mod: 1,
		text: "I gain a +1 bonus to saving throws.",
	}],
};
FeatsList["blessing of understanding"] = {
	name: "Blessing of Understanding",
	source: [["DMG24", 99]],
	type: "supernatural gift (blessing)",
	description: "My Wisdom score increases by 2, up to a maximum of 22.",
	descriptionFull: "Your Wisdom score increases by 2, up to a maximum of 22.",
	scores: [0, 0, 0, 0, 2, 0],
	scoresMaxLimited: [0, 0, 0, 0, 22, 0],
};
FeatsList["blessing of valhalla"] = {
	name: "Blessing of Valhalla",
	source: [["DMG24", 99]],
	type: "supernatural gift (blessing)",
	description: "As a Magic action once every 7 days, I can blow this horn to summon 2 warrior spirits within 60 ft of me. They are **Berserkers** and disappear after 1 hour, or when they drop to 0 HP. They are Friendly to me and my allies and follow my commands. See Companion page.",
	descriptionFull: "This Blessing grants you the power to summon spirit warriors, as if you are blowing a silver *Horn of Valhalla*. Once you use this Blessing, you can't use it again until 7 days have passed.",
	usages: 1,
	recovery: "7 days",
	creaturesAdd: [["Warrior Spirit", true]],
	creatureOptions: [Object.assign(
		{},
		MagicItemsList["horn of valhalla"].creatureOptions[0],
		{
			eval: function (prefix) {
				Value(prefix + "Comp.Desc.Name", "Blessing of Valhalla's Warrior Spirit");
				Value(prefix + "Comp.Type", "Summon");
				Value(prefix + "Comp.Use.Attack.1.Weapon Selection", "Greataxe");
			},
		}
	)],
};
FeatsList["blessing of weapon enhancement"] = {
	name: "Blessing of Weapon Enhancement",
	source: [["DMG24", 99]],
	type: "supernatural gift (blessing)",
	description: 'One nonmagical weapon in my possession becomes a +1 Weapon while I wield it. Add "+1" to the name of a weapon on the first page to have the automation apply this benefit.',
	descriptionFull: "One nonmagical weapon in your possession becomes a *+1 Weapon* while you wield it.",
};
FeatsList["blessing of wound closure"] = {
	name: "Blessing of Wound Closure",
	source: [["DMG24", 99]],
	type: "supernatural gift (blessing)",
	description: [
		"This Blessing functions as a *Periapt of Wound Closure*" + (typePF ? "." : ", which give me the following benefits."),
		"##Life Preservation##. Whenever I make a Death Saving Throw, I can change a roll of 9 or less to a 10, turning a failure into a success. ##Natural Healing Boost##. Whenever I roll a Hit Point Die to regain Hit Points, I double the number of Hit Points it restores.",
	],
	descriptionFull: "This Blessing grants you the benefits of a *Periapt of Wound Closure*.",
};
// Supernatural Gifts - Charms
var DMG24_CharmSpellChanges = {
	components: "",
	compMaterial: "Spells cast from a Charm require no spell components.",
	changes: "If a Charm lets a character cast a spell, the character can do so without expending a spell slot or providing any spell components.",
};
FeatsList["charm of animal conjuring"] = {
	name: "Charm of Animal Conjuring",
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	description: "This Charm allows me to cast *Conjure Animals*. Once used three times, the Charm vanishes from me.",
	descriptionFull: "This Charm allows you to cast *Conjure Animals*. Once used three times, the Charm vanishes from you.",
	usages: 3,
	recovery: "\u2013",
	spellFirstColTitle: "Ch",
	allowUpCasting: false,
	spellcastingAbility: "class", // assumption, not clear in RAW
	spellcastingBonus: [{
		name: "3 times",
		spells: ["conjure animals"],
		selection: ["conjure animals"],
		firstCol: 1,
	}],
	spellChanges: {
		"conjure animals": DMG24_CharmSpellChanges,
	},
};
FeatsList["charm of darkvision"] = {
	name: "Charm of Darkvision",
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	description: "This Charm allows me to cast *Darkvision*. Once used three times, the Charm vanishes from me.",
	descriptionFull: "This Charm allows you to cast *Darkvision*. Once used three times, the Charm vanishes from you.",
	usages: 3,
	recovery: "\u2013",
	spellFirstColTitle: "Ch",
	spellcastingBonus: [{
		name: "3 times",
		spells: ["darkvision"],
		selection: ["darkvision"],
		firstCol: 1,
	}],
	spellChanges: {
		"darkvision": DMG24_CharmSpellChanges,
	},
};
FeatsList["charm of feather falling"] = {
	name: "Charm of Feather Falling",
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	description: "This Charm grants me the benefits of a *Ring of Feather Falling*. These benefits last for 10 days, after which the Charm vanishes from me. When I fall while having this charm, I descend 60 ft per round and take no damage from falling.",
	descriptionFull: "This Charm grants you the benefits of a *Ring of Feather Falling*. These benefits last for 10 days, after which the Charm vanishes from you.",
};
FeatsList["charm of heroism"] = {
	name: "Charm of Heroism",
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	description: "As a Magic action, I can use this Charm to gain 10 Temporary Hit Points that last for 1 hour. For the same duration, I'm under the effect of the *Bless* spell (no Concentration required). *Bless* allows me to add +1d4 on all my attack rolls and saving throws. Once I use it, the Charm vanishes from me.",
	descriptionFull: "This Charm allows you to give yourself the benefit of a *Potion of Heroism* as a Magic action. Once you do so, the Charm vanishes from you.",
	action: [["action", ""]],
};
FeatsList["charm of restoration"] = {
	name: "Charm of Restoration",
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	description: "This Charm has 3 charges. I can expend some of its charges to cast one of the following spells: *Greater Restoration* (2 charges) or *Lesser Restoration* (1 charge). Once all its charges have been expended, the Charm vanishes from me.",
	descriptionFull: "This Charm has 3 charges. You can expend some of its charges to cast one of the following spells: *Greater Restoration* (2 charges) or *Lesser Restoration* (1 charge). Once all its charges have been expended, the Charm vanishes from you.",
	usages: 3,
	recovery: "\u2013",
	spellFirstColTitle: "Ch",
	spellcastingBonus: [{
		name: "1 charge",
		spells: ["lesser restoration"],
		selection: ["lesser restoration"],
		firstCol: 1,
	}, {
		name: "2 charges",
		spells: ["greater restoration"],
		selection: ["greater restoration"],
		firstCol: 2,
	}],
	spellChanges: {
		"lesser restoration": DMG24_CharmSpellChanges,
		"greater restoration": DMG24_CharmSpellChanges,
	},
};
FeatsList["charm of the slayer"] = {
	name: "Charm of the Slayer",
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	description: "Select one of the choices.",
	descriptionFull: "One weapon in your possession becomes a *Dragon Slayer* or *Giant Slayer* (DM's choice) for the next 9 days. The Charm then vanishes from you, and the weapon returns to normal.",
	allowDuplicates: true,
	choices: ["Dragon Slayer", "Giant Slayer"],
	"dragon slayer": {
		name: "Charm of the Dragon Slayer",
		description: "One weapon in my possession becomes a *Dragon Slayer* for the next 9 days. The Charm then vanishes, and the weapon reverts back. I gain a +1 bonus to attack and damage rolls made with a *Dragon Slayer* weapon. The weapon deals an extra 3d6 damage of the weapon's type if the target is a Dragon.",
		calcChanges: MagicItemsList["dragon slayer"].calcChanges,
	},
	"giant slayer": {
		name: "Charm of the Giant Slayer",
		description: "One of my weapons becomes a *Giant Slayer* for the next 9 days. The Charm then vanishes, and the weapon reverts back. The weapon gain a +1 bonus to attack and damage. When I hit a Giant with it, the Giant takes +2d6 damage of the weapon's type and must make a DC 15 Strength save or be knocked Prone.",
		calcChanges: MagicItemsList["giant slayer"].calcChanges,
	},
};
FeatsList["charm of vitality"] = {
	source: [["DMG24", 99]],
	type: "supernatural gift (charm)",
	name: "Charm of Vitality",
	description: "As a Magic action, I can activate this Charm to remove any Exhaustion levels I have and the Poisoned condition from me. For the next 24 hours, I regain the maximum number of Hit Points for any Hit Point Die spend. Once I activate it, the Charm vanishes from me.",
	descriptionFull: "This Charm allows you to give yourself the benefit of a *Potion of Vitality* as a Magic action. Once you do so, the Charm vanishes from you.",
};
// Supernatural Gifts - Bastion Charms
FeatsList["arcane study charm"] = {
	name: "Charm from Arcane Study",
	sortname: "Arcane Study Charm",
	source: [["DMG24", 336]],
	type: "supernatural gift (charm)",
	description: "After spending a Long Rest in my Bastion with an Arcane Study, I gain a magical Charm that lasts for 7 days or until I use it. The Charm allows me to cast *Identify* without expending a spell slot or using Material components. I can't gain this Charm again while I still have it.",
	descriptionFull: "After spending a Long Rest in your Bastion with an Arcane Study, you gain a magical Charm that lasts for 7 days or until you use it. The Charm allows you to cast *Identify* without expending a spell slot or using Material components. You can't gain this Charm again while you still have it.",
	spellFirstColTitle: "Us",
	spellcastingBonus: [{
		name: "One-time use",
		spells: ["identify"],
		selection: ["identify"],
		firstCol: "checkbox",
	}],
	spellChanges: {
		"identify": DMG24_CharmSpellChanges,
	},
};
FeatsList["observatory charm"] = {
	name: "Charm from Observatory",
	sortname: "Observatory Charm",
	source: [["DMG24", 343]],
	type: "supernatural gift (charm)",
	description: "After spending a Long Rest in my Observatory in my Bastion, I gain a magical Charm that lasts for 7 days or until I use it. The Charm allows me to cast *Contact Other Plane* without expending a spell slot. I can't gain this Charm again while I still have it.",
	descriptionFull: "You can use your Observatory to peer into the far corners of Wildspace and the Astral Plane. After spending a Long Rest in your Observatory in your Bastion, you gain a magical Charm that lasts for 7 days or until you use it. The Charm allows you to cast *Contact Other Plane* without expending a spell slot. You can't gain this Charm again while you still have it.",
	spellFirstColTitle: "Us",
	spellcastingAbility: "class", // assumption, not clear in RAW
	spellcastingBonus: [{
		name: "One-time use",
		spells: ["contact other plane"],
		selection: ["contact other plane"],
		firstCol: "checkbox",
	}],
	spellChanges: {
		"contact other plane": DMG24_CharmSpellChanges,
	},
};
FeatsList["reliquary charm"] = {
	name: "Charm from Reliquary",
	sortname: "Reliquary Charm",
	source: [["DMG24", 344]],
	type: "supernatural gift (charm)",
	description: "After spending a Long Rest in my Bastion with a Reliquary, I gain a magical Charm that lasts for 7 days or until I use it. The Charm allows me to cast *Greater Restoration* once without expending a spell slot or using Material components. I can't gain this Charm again while I still have it.",
	descriptionFull: "After spending a Long Rest in your Bastion with a Reliquary, you gain a magical Charm that lasts for 7 days or until you use it. The Charm allows you to cast *Greater Restoration* once without expending a spell slot or using Material components. You can't gain this Charm again while you still have it.",
	spellFirstColTitle: "Us",
	spellcastingBonus: [{
		name: "One-time use",
		spells: ["greater restoration"],
		selection: ["greater restoration"],
		firstCol: "checkbox",
	}],
	spellChanges: {
		"greater restoration": DMG24_CharmSpellChanges,
	},
};
FeatsList["sanctuary charm"] = {
	name: "Charm from Sanctuary",
	sortname: "Sanctuary Charm",
	source: [["DMG24", 345]],
	type: "supernatural gift (charm)",
	description: "After spending a Long Rest in my Bastion with a Sanctuary, I gain a magical Charm that lasts for 7 days or until I use it. The Charm allows me to cast *Healing Word* once without expending a spell slot. I can't gain this Charm again while I still have it.",
	descriptionFull: "After spending a Long Rest in your Bastion with a Sanctuary, you gain a magical Charm that lasts for 7 days or until you use it. The Charm allows you to cast *Healing Word* once without expending a spell slot. You can't gain this Charm again while you still have it.",
	spellFirstColTitle: "Us",
	allowUpCasting: false,
	spellcastingBonus: [{
		name: "One-time use",
		spells: ["healing word"],
		selection: ["healing word"],
		firstCol: "checkbox",
	}],
	spellChanges: {
		"healing word": DMG24_CharmSpellChanges,
	},
};
FeatsList["sanctum charm"] = {
	name: "Charm from Sanctum",
	sortname: "Sanctum Charm",
	source: [["DMG24", 346]],
	type: "supernatural gift (charm)",
	description: "After spending a Long Rest in my Bastion with a Sanctum, I gain a magical Charm that lasts for 7 days or until I use it. The Charm allows me to cast *Heal* once without expending a spell slot. I can't gain this Charm again while I still have it.",
	descriptionFull: "After spending a Long Rest in your Bastion with a Sanctum, you gain a magical Charm that lasts for 7 days or until you use it. The Charm allows you to cast *Heal* once without expending a spell slot. You can't gain this Charm again while you still have it.",
	spellFirstColTitle: "Us",
	allowUpCasting: false,
	spellcastingBonus: [{
		name: "One-time use",
		spells: ["heal"],
		selection: ["heal"],
		firstCol: "checkbox",
	}],
	spellChanges: {
		"heal": DMG24_CharmSpellChanges,
	},
};

// Magic Items
MagicItemsList["adamantine ammunition"] = {
	name: "Adamantine Ammunition",
	nameTest: /adamantine.+(ammunition|ammo|\u180B)/i,
	source: [["DMG24", 227]],
	type: "Weapon (Any Ammunition)",
	rarity: "Uncommon",
	magicItemTable: "Armaments",
	description: "This ammunition is made of adamantine, one of the hardest substances in existence. Whenever I hit an object with it, the hit is a Critical Hit.",
	descriptionFull: "This piece of ammunition is made of adamantine, one of the hardest substances in existence. Whenever this piece of ammunition hits an object, the hit is a Critical Hit.",
	allowDuplicates: true,
	chooseGear: {
		type: "ammo",
		prefixOrSuffix: ["between", "Adamantine", "\u180B"],
		itemName1stPage: ["suffix", "Adamantine"],
		descriptionChange: ["replace", "ammunition"],
		excludeCheck: function (inObjKey, inObj) {
			return /vials|flasks/i.test(inObj.icon);
		},
		removePluralS: true,
	},
};
MagicItemsList["adamantine weapon"] = {
	name: "Adamantine Weapon",
	nameTest: /adamantine.+(weapon|\uFEFF)/i,
	source: [["DMG24", 227]],
	type: "Weapon (Any Melee)",
	rarity: "Uncommon",
	magicItemTable: "Armaments",
	description: "This weapon is made of adamantine, one of the hardest substances in existence. Whenever I hit an object with it, the hit is a Critical Hit.",
	descriptionFull: "This weapon is made of adamantine, one of the hardest substances in existence. Whenever this weapon hits an object, the hit is a Critical Hit.",
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Adamantine", "\uFEFF"],
		itemName1stPage: ["suffix", "Adamantine"],
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isMeleeWeapon;
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.isMeleeWeapon && /adamantine/i.test(v.WeaponTextName)) {
					fields.Description += (fields.Description ? "; " : "") + "Auto-Crit on objects";
				}
			},
			'If I include the word "Adamantine" in the name of a melee weapon, it will be treated as the magic item Adamantine Weapon. Whenever it hits an object, it automatically scores a Critical Hit.',
		],
	},
};
MagicItemsList["alchemy jug"] = {
	name: "Alchemy Jug",
	source: [["DMG24", 227]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: "Implements",
	description: "As a Magic action, command the jug to produce liquid; or Utilize action to uncork and pour 2 gal/min. It only makes one liquid up to its max amount, until the next dawn. Oil (1 qt), acid (8 fl oz), basic poison (4 fl oz), beer (4 gal), honey/wine (1 gal), fresh water (8 gal), mayonnaise/vinegar (2 gal), salt water (12 gal).",
	descriptionLong: [
		"A heavy ceramic jug. As a Magic action, the jug can be commanded to hold a chosen liquid. With a Utilize action, I can uncork the jug and pour the liquid out at 2 gallons per minute. Once commanded to produce a liquid, it can't produce a different one or more than the maximum of one, until the next dawn.",
		"Liquids (with maximum): acid (8 fl oz), basic poison (4 fl oz), beer (4 gallons), honey (1 gallon), mayonnaise (2 gallons), oil (1 quart), vinegar (2 gallons), fresh water (8 gallons), salt water (12 gallons), wine (1 gallon).",
	],
	descriptionFull: [
		"This ceramic jug appears to be able to hold a gallon of liquid and weighs 12 pounds whether full or empty. The jug sloshes when it is shaken, even if the jug is empty.",
		"You can take a Magic action and name one liquid from the Alchemy Jug Liquids table to cause the jug to produce the chosen liquid. Afterward, you can uncork the jug as a Utilize action and pour that liquid out, up to 2 gallons per minute. The maximum amount of liquid the jug can produce depends on the liquid you named.",
		"Once the jug starts producing a liquid, it can't produce a different one, or more of one that has reached its maximum, until the next dawn.",
		[
			["Liquid",    "", "Max. Amount"],
			["Acid",      "", "8 ounces"],
			["Basic Poison",  "4 ounces"],
			["Beer",      "", "4 gallons"],
			["Honey",     "", "1 gallon"],
			["Mayonnaise",    "2 gallons"],
			["Oil",       "", "1 quart"],
			["Vinegar",   "", "2 gallons"],
			["Water, fresh",  "8 gallons"],
			["Water, salt  ", "12 gallons"],
			["Wine",      "", "1 gallon"],
		],
	],
	weight: 12,
};
MagicItemsList["armor of gleaming"] = {
	name: "Armor of Gleaming",
	nameTest: "of Gleaming \u180C",
	source: [["DMG24", 230]],
	type: "Armor (Any Light, Medium, or Heavy)",
	rarity: "Common",
	description: "This armor never gets dirty.",
	descriptionFull: "This armor never gets dirty.",
	allowDuplicates: true,
	chooseGear: {
		type: "armor",
		prefixOrSuffix: "prefix",
		descriptionChange: ["replace", "armor"],
	},
};
MagicItemsList["baba yaga's dancing broom"] = {
	name: "Baba Yaga's Dancing Broom",
	source: [["DMG24", 232]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: "Arcana",
	attunement: true,
	description: "As a Magic action, I can transform this broom into an **Animated Broom**. I can mentally command the broom if I'm in 30 ft and not Incapacitated (no action). It acts after me on my Initiative. As a Bonus Action, I can render the broom inanimate, restoring all of its HP. If it is reduced to 0 HP while animated, it is destroyed.",
	descriptionFull: [
		"The archfey Baba Yaga crafted many of these magic brooms. No two appear exactly alike. While holding the broom, you can take a Magic action to transform it into an **Animated Broom** under your control. The broom then moves into an unoccupied space as close to you as possible. The broom acts immediately after you on your Initiative count and remains animate until you take a Bonus Action and use a command word to render it inanimate.",
		"On your turn, you can mentally command the animated broom if it is within 30 feet of you and you don't have the Incapacitated condition (no action required). You decide what action the broom takes and where it moves during its next turn, or you can issue it a general command, such as to attack your enemies or guard a location.",
		"If the broom is reduced to 0 Hit Points, it shatters and is destroyed. If the broom reverts to its inanimate form before losing all its Hit Points it regains all of them.",
	],
	action: [["action", " (animate)"], ["action", " (stop)"]],
	creaturesAdd: [["Animated Broom", true, function (AddRemove, prefix) {
		var obj = MagicItemsList["baba yaga's dancing broom"];
		if (!AddRemove || !obj) return;
		// Set type
		Value(prefix + "Comp.Type", "Magic Item");
		// Set name
		var name = obj.name;
		Value(prefix + "Comp.Desc.Name", name);
		// Feature text
		var featureAddition = "##\u25C6 Owner##. The broom obeys the mental commands of its owner, which they can give while within 30 ft and not Incapacitated. The broom takes its turn immediately after its owner's on their Initiative count. If the broom is reduced to 0 HP, it is destroyed. Its owner can render the broom inanimate as a Bonus Action.";
		// Note text - full magic item description
		var source = stringSource(obj, "first,abbr");
		var description = formatDescriptionFull(obj.descriptionFull, true);
		description = ConvertToFirstPerson(description).replace("after I", "after me");
		var noteAddition = "#\u25C6 " + name + "# (" + source + ")\n" + description;
		// Metric conversion if necessary
		if (What("Unit System") === "metric") {
			featureAddition = ConvertToMetric(featureAddition, 0.5);
			noteAddition = ConvertToMetric(noteAddition, 0.5);
		}
		// Add feature and note to the sheet
		AddString(prefix + "Comp.Use.Features", featureAddition, true);
		AddString(prefix + "Cnote.Left", noteAddition, true);
	}]],
};
MagicItemsList["bead of refreshment"] = {
	name: "Bead of Refreshment",
	source: [["DMG24", 235]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "I can dissolve this flavorless, gelatinous bead in a liquid, transforming it into up to a pint of fresh, cold drinking water. The bead has no effect on magical liquids or harmful substances such as poison. This item can only be used once.",
	descriptionFull: "This flavorless, gelatinous bead dissolves in liquid, transforming up to a pint of the liquid into fresh, cold drinking water. The bead has no effect on magical liquids or harmful substances such as poison.",
};
MagicItemsList["blackrazor"] = {
	name: "Blackrazor",
	source: [["DMG24", 236]],
	type: "Weapon (Greatsword)",
	rarity: "Artifact",
	attunement: true,
	description: "This sentient +3 Greatsword gives me 30 ft Blindsight and makes me immune to being Charmed or Frightened. Once per dawn it can cast *Haste* on me as it sees fit. If I use it to bring a creature to 0 HP, it devours the creature's soul, granting me Temporary HP equal to the slain creature's max HP. See Notes page.",
	descriptionFull: [
		"Hidden in the dungeon of White Plume Mountain, *Blackrazor* shines like a piece of night sky filled with stars. Its black scabbard is decorated with pieces of cut obsidian.",
		'You gain a +3 bonus to attack rolls and damage rolls made with this magic weapon. If you hit an Undead with this weapon, you take 1d10 Necrotic damage, and the target regains 1d10 Hit Points. If this Necrotic damage reduces you to 0 Hit Points, *Blackrazor* devours your soul (see "Devour Soul" below).',
		"While you hold this weapon, you have Immunity to the Charmed and Frightened conditions, and you have Blindsight with a range of 30 feet.",
		"***Devour Soul***. Whenever you use *Blackrazor* to reduce a creature to 0 Hit Points, the sword slays the creature and devours its soul unless it is a Construct or an Undead. A creature whose soul has been devoured by *Blackrazor* can be restored to life only by a *Wish* spell.",
		"When *Blackrazor* devours a soul that isn't yours, you gain Temporary Hit Points equal to the slain creature's Hit Point maximum.",
		"***Haste***. *Blackrazor* can cast *Haste* on you, after which it can't cast this spell again until the next dawn. *Blackrazor* decides when to cast the spell, which takes effect at the start of your turn. The spell lasts for 1 minute (no Concentration required) or until *Blackrazor* decides to end it, which it can do at the end of any of your turns.",
		"***Sentience***. *Blackrazor* is a sentient Chaotic Neutral weapon with an Intelligence of 17, a Wisdom of 10, and a Charisma of 19. It has hearing and Darkvision out to 120 feet.",
		"The weapon speaks Common and can communicate with its wielder telepathically. Its voice is deep and echoing. While you are attuned to it, *Blackrazor* also understands every language you know.",
		"***Personality***. *Blackrazor* speaks with an imperious tone, as though accustomed to being obeyed.",
		"The sword's purpose is to consume souls. It doesn't care whose souls it eats, including the wielder's. The sword believes that all matter and energy sprang from a void of negative energy and will one day return to it. *Blackrazor* is meant to hurry that process along.",
		"Despite its nihilism, *Blackrazor* feels a strange kinship to *Wave* and *Whelm*, two other weapons locked away under White Plume Mountain. It wants the three weapons to be reunited and wielded together in combat, even though it violently disagrees with *Whelm* and finds *Wave* tedious.",
		"*Blackrazor*'s hunger for souls must be regularly fed. If the sword goes 3 days or more without consuming a soul, a conflict between it and its wielder occurs at the next sunset.",
		"***Destroying Blackrazor***. *Blackrazor* can be destroyed by crushing it in the great gears of Mechanus. Primus, the creator of the modrons, also knows a series of musical tones that *Blackrazor* can't stand to hear, causing the sword to shatter.",
	],
	weight: 6,
	weaponOptions: [{
		baseWeapon: "greatsword",
		regExpSearch: /blackrazor/i,
		name: "Blackrazor",
		source: [["DMG24", 236]],
		description: "Heavy, two-handed; Devours soul; Heals undead",
		modifiers: [3, 3],
		selectNow: true,
	}],
	toNotesPage: [
		{
			name: "Blackrazor",
			useDescriptionFull: function (str) {
				return str.replace("magic weapon", "magic Greatsword").replace("reduces I", "reduces me");
			},
		},
		Object.assign({}, sentientItemConflictNote, { amendTo: "Blackrazor" }),
	],
	savetxt: { immune: ["charmed", "frightened"] },
	vision: [["Blindsight", 30]],
	spellcastingBonus: [{
		name: "Once per dawn",
		spells: ["haste"],
		selection: ["haste"],
		firstCol: "onceday",
	}],
	spellChanges: {
		"haste": {
			range: "Self",
			duration: "1 min",
			description: "I get +2 AC, speed \xD72, Adv on Dex saves, extra Act: Atk (1 only), Dash, Disengage, Hide, or Utilize",
			changes: "*Blackrazor* casts the spell on me, so it doesn't require my Concentration, but *Blackrazor* can stop the spell at any time.",
		},
	},
};
MagicItemsList["boots of false tracks"] = {
	name: "Boots of False Tracks",
	source: [["DMG24", 239]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Implements",
	attunement: true,
	description: "While wearing these boots, I can have them leave tracks like those of any kind of Humanoid of my size.",
	descriptionFull: "While wearing these boots, you can have them leave tracks like those of any kind of Humanoid of your size.",
};
MagicItemsList["candle of the deep"] = {
	name: "Candle of the Deep",
	source: [["DMG24", 242]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "The flame of this candle is not extinguished when immersed in water. It gives off light and heat like a normal candle.",
	descriptionFull: "The flame of this candle isn't extinguished when immersed in water. It gives off light and heat like a normal candle.",
};
MagicItemsList["cap of water breathing"] = {
	name: "Cap of Water Breathing",
	source: [["DMG24", 242]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: ["Arcana", "Implements"],
	description: "As a Magic action while wearing this cap underwater, I can create a bubble of air around my head. This bubble allows me to breathe normally underwater. This bubble stays with me until the cap is removed or I am no longer underwater.",
	descriptionFull: "While wearing this cap underwater, you can take a Magic action to create a bubble of air around your head. This bubble allows you to breathe normally underwater. This bubble stays with you until the cap is removed or you are no longer underwater.",
	action: [["action", ""]],
};
MagicItemsList["cast-off armor"] = {
	name: "Cast-Off Armor",
	nameTest: /cast-off.+(armou?r|\u180C)/i,
	source: [["DMG24", 243]],
	type: "Armor (Any Light, Medium, or Heavy)",
	rarity: "Common",
	magicItemTable: "Armaments",
	description: "As a Magic action, I can doff this armor.",
	descriptionFull: "You can doff this armor as a Magic action.",
	allowDuplicates: true,
	chooseGear: {
		type: "armor",
		prefixOrSuffix: ["between", "Cast-Off", "\u180C"],
		itemName1stPage: ["suffix", "Cast-Off"],
		descriptionChange: ["replace", "armor"],
	},
	action: [["action", ""]],
};
MagicItemsList["cauldron of rebirth"] = {
	name: "Cauldron of Rebirth",
	source: [["DMG24", 243]],
	type: "Wondrous Item",
	rarity: "Very Rare",
	magicItemTable: ["Arcana", "Relics"],
	attunement: true,
	prerequisite: "Requires Attunement by a Druid or Warlock",
	prereqeval: function (v) {
		return !!(classes.known.druid || classes.known.warlock);
	},
	description: "After a Long Rest, I can use this Tiny pot to create a *Potion of Greater Healing* that lasts for 24 hours. As a Magic action, I can have the pot grow to fit a Medium creature, or return to its original size. Once every 7 days, I can place a dead Humanoid in the pot with 200 lb of salt (10 GP) for 8 hours to *Raise Dead*.",
	descriptionLong: "I can use this Tiny pot as a Spellcasting Focus for my spells and it functions as a suitable component for the *Scrying* spell. When I finish a Long Rest, I can use the cauldron to create a *Potion of Greater Healing* that lasts for 24 hours. As a Magic action, I can have the pot grow to fit a Medium creature, or return to its original size. I can place a dead Humanoid in the pot with 200 lb of salt (10 GP) for 8 hours to return the creature to life as if by *Raise Dead* at the next dawn. Once used, this property can't be used again for 7 days.",
	descriptionFull: [
		"This Tiny pot bears relief scenes of heroes on its cast-iron sides.",
		"You can use the cauldron as a Spellcasting Focus for your spells, and it functions as a suitable component for the *Scrying* spell.",
		"***Brew Potion***. When you finish a Long Rest, you can use the cauldron to create a *Potion of Healing* (greater), which takes 1 minute. The potion lasts for 24 hours, then loses its magic if not consumed.",
		"***Raise Dead***. As a Magic action, you can cause the cauldron to grow large enough for a Medium creature to crouch within. You can revert the cauldron to its normal size as a Magic action, harmlessly shunting anything that can't fit inside to the nearest unoccupied space.",
		"If you place the corpse of a Humanoid into the cauldron and cover the corpse with 200 pounds of salt (which costs 10 GP) for at least 8 hours, the salt is consumed and the creature returns to life as if by *Raise Dead* at the next dawn. Once used, this property can't be used again for 7 days.",
	],
	weight: 10, // as iron pot
	action: [["action", " (grow/shrink)"]],
	usages: 1,
	recovery: "7 days",
	additional: "Raise Dead",
	spellcastingBonus: [{
		name: "Cauldron of Rebirth",
		spells: ["raise dead"],
		selection: ["raise dead"],
	}],
};
MagicItemsList["charlatan's die"] = {
	name: "Charlatan's Die",
	source: [["DMG24", 243]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Implements",
	attunement: true,
	description: "Whenever I roll this six-sided die, I can control which number it rolls.",
	descriptionFull: "Whenever you roll this six-sided die, you can control which number it rolls.",
};
MagicItemsList["cloak of billowing"] = {
	name: "Cloak of Billowing",
	source: [["DMG24", 244]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	description: "As a Bonus Action while wearing this cloak, I can make it billow dramatically for 1 minute.",
	descriptionFull: "While wearing this cloak, you can take a Bonus Action to make it billow dramatically for 1 minute.",
	action: [["bonus action", ""]],
};
MagicItemsList["cloak of many fashions"] = {
	name: "Cloak of Many Fashions",
	source: [["DMG24", 245]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "As a Bonus Action while wearing this cloak, I can change the style, color, and apparent quality of the garment. Regardless of its appearance, the cloak's weight doesn't change and it can't be anything but a cloak. Although it can duplicate the appearance of other magic cloaks, it doesn't gain their magical properties.",
	descriptionFull: "While wearing this cloak, you can take a Bonus Action to change the style, color, and apparent quality of the garment. The cloak's weight doesn't change. Regardless of its appearance, the cloak can't be anything but a cloak. Although it can duplicate the appearance of other magic cloaks, it doesn't gain their magical properties.",
	action: [["bonus action", ""]],
};
MagicItemsList["clockwork amulet"] = {
	name: "Clockwork Amulet",
	source: [["DMG24", 245]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Implements",
	description: "When I make an attack roll while wearing the amulet, I can forgo rolling the d20 to get a 10 on the die. Once used, I can't do so again until the next dawn. This copper amulet contains tiny interlocking gears and is powered by magic from Mechanus. Faint ticking and whirring noises emanate from within.",
	descriptionFull: [
		"This copper amulet contains tiny interlocking gears and is powered by magic from Mechanus, a plane of clockwork predictability. Faint ticking and whirring noises emanate from within.",
		"When you make an attack roll while wearing the amulet, you can forgo rolling the d20 to get a 10 on the die. Once used, this property can't be used again until the next dawn.",
	],
	usages: 1,
	recovery: "Dawn",
};
MagicItemsList["clothes of mending"] = {
	name: "Clothes of Mending",
	source: [["DMG24", 245]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	description: "This elegant outfit magically mends itself to counteract daily wear and tear. Pieces of the outfit that are destroyed can't be repaired in this way.",
	descriptionFull: "This elegant outfit magically mends itself to counteract daily wear and tear. Pieces of the outfit that are destroyed can't be repaired in this way.",
	weight: 4,
};
MagicItemsList["cube of summoning"] = {
	name: "Cube of Summoning",
	source: [["DMG24", 247]],
	type: "Wondrous Item",
	rarity: "Rare",
	magicItemTable: "Arcana",
	description: "As a Magic action once per dawn, I can crank the handle of this Tiny cube to cast a random *Summon* spell at level 5 (save DC 17, +9 attack bonus) without requiring Concentration. The creature appears in a the nearest unoccupied space. See the Notes page to determine which *Summon* spell is cast.",
	descriptionFull: [
		"This Tiny cube looks like a jack-in-the-box. When you wind its crank as a Magic action, a merry tune emits from the box, the lid pops open, a creature appears in the nearest unoccupied space, and the lid closes. The lid can't otherwise be opened.",
		"Roll on the table below to determine which spell the cube casts to summon the creature. The spell is cast at level 5 (save DC 17, +9 attack bonus) and doesn't require Concentration, but you otherwise function as the spell's caster.",
		"Once the cube summons a creature, the cube can't do so again until the next dawn.",
		[
			["1d6", "Spell"],
			["  1", "*Summon Aberration*"],
			["  2", "*Summon Beast*"],
			["  3", "*Summon Construct*"],
			["  4", "*Summon Dragon*"],
			["  5", "*Summon Elemental*"],
			["  6", "*Summon Fey*"],
		],
	],
	usages: 1,
	recovery: "Dawn",
	fixedDC: 17,
	spellFirstColTitle: "d6",
	spellcastingBonus: [{
		name: "d6 result: 1",
		spells: ["summon aberration"],
		selection: ["summon aberration"],
		firstCol: 1,
	}, {
		name: "d6 result: 2",
		spells: ["summon beast"],
		selection: ["summon beast"],
		firstCol: 2,
	}, {
		name: "d6 result: 3",
		spells: ["summon construct"],
		selection: ["summon construct"],
		firstCol: 3,
	}, {
		name: "d6 result: 4",
		spells: ["summon dragon"],
		selection: ["summon dragon"],
		firstCol: 4,
	}, {
		name: "d6 result: 5",
		spells: ["summon elemental"],
		selection: ["summon elemental"],
		firstCol: 5,
	}, {
		name: "d6 result: 6",
		spells: ["summon fey"],
		selection: ["summon fey"],
		firstCol: 6,
	}],
	spellChanges: {
		"summon aberration": {
			description: "Chosen Aberrant Spirit; SL 5; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B",
			changes: "Cast at level 5.",
		},
		"summon beast": {
			description: "Chosen Bestial Spirit; SL 5; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B",
			changes: "Cast at level 5.",
		},
		"summon construct": {
			description: "Chosen Construct Spirit; SL 5; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B",
			changes: "Cast at level 5.",
		},
		"summon elemental": {
			description: "Chosen Elemental Spirit; SL 5; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B",
			changes: "Cast at level 5.",
		},
		"summon fey": {
			description: "Chosen Fey Spirit; SL 5; obeys verbal commands; takes turn after mine; vanishes at 0 HP; see B",
			changes: "Cast at level 5.",
		},
	},
	toNotesPage: [{
		name: "Cube of Summoning",
		useDescriptionFull: true,
	}],
};
MagicItemsList["dark shard amulet"] = {
	name: "Dark Shard Amulet",
	source: [["DMG24", 248]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	attunement: true,
	prerequisite: "Requires Attunement by a Warlock",
	prereqeval: function (v) {
		return !!classes.known.warlock;
	},
	description: "I can use this otherworldly amulet as a Spellcasting Focus for my Warlock spells. As a Magic action once per Long Rest, I can use it to attempt to cast a Warlock cantrip with a casting time of an action that I don't know. To do so, I must make a DC 10 Arcana check. If I fail, I waste the use of the property and my action.",
	descriptionFull: [
		"This amulet is fashioned from a shard of resilient material originating from an otherworldly realm. While you are wearing it, you gain the following benefits.",
		"***Spellcasting Focus***. You can use the amulet as a Spellcasting Focus for your Warlock spells.",
		"***Unknown Spell***. As a Magic action, you can try to cast a cantrip that you don't know. The cantrip must be on the Warlock spell list and have a casting time of an action, and you make a DC 10 Intelligence (Arcana) check. On a successful check, you cast the spell. On a failed check, the spell fails, and the action used to cast it is wasted. In either case, you can't use this property again until you finish a Long Rest.",
	],
	weight: 1,
	usages: 1,
	recovery: "Long Rest",
	spellcastingAbility: "warlock",
	spellFirstColTitle: "",
	spellcastingPreparedCantrips: { "class": "warlock" },
	allowUpCasting: true,
	spellcastingBonus: [{
		name: 'Enable "Prepare cantrips"',
		spells: [],
	}],
	calcChanges: {
		spellList: [function (spList, spName, spType) {
			if (spName.indexOf("dark shard amulet") !== -1) {
				var allWizardCantrips = CreateSpellList({ "class": "warlock", level: [0, 0] });

				// Remove spells that do not have a casting time of an action
				var actionWizardCantrips = allWizardCantrips.filter(function (spellName) {
					return /\bAct(ion)?|1 a(ct)?/i.test(SpellsList[spellName].time);
				});

				var allSpellsKnown = [];
				for (var sCast in CurrentSpells) {
					if (sCast.refType === "item") continue;
					var oCast = CurrentSpells[sCast];
					if (oCast.selectCa) allSpellsKnown = allSpellsKnown.concat(oCast.selectCa);
					if (oCast.selectBo) allSpellsKnown = allSpellsKnown.concat(oCast.selectBo);
				};
				var knownCantrips = OrderSpells(allSpellsKnown, "single", false, false, 0);

				// Remove the already known cantrips, from any source except magic items
				var cantripsToAdd = actionWizardCantrips.filter(function (spellName){
					return knownCantrips.indexOf(spellName) === -1;
				});

				spList.spells = (spList.spells || []).concat(cantripsToAdd);
			};
		}],
		spellAdd: [function (spellKey, spellObj, spName, isDuplicate) {
			if (spName.indexOf("dark shard amulet") !== -1) {
				spellObj.firstCol = "";
			};
		}],
	},
};
MagicItemsList["dread helm"] = {
	name: "Dread Helm",
	source: [["DMG24", 254]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Armaments",
	description: "While I'm wearing this fearsome steel helm, my eyes glow red and the rest of my face is hidden in shadow.",
	descriptionFull: "While you're wearing this fearsome steel helm, your eyes glow red and the rest of your face is hidden in shadow.",
	weight: 1,
};
MagicItemsList["driftglobe"] = { // This item is worded poorly considering its original at https://web.archive.org/web/20160123065749/http://archive.wizards.com/dnd/article.asp?x=fr/fx20030129rt
	name: "Driftglobe",
	source: [["DMG24", 254]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: ["Arcana", "Implements"],
	description: "I can command this glass sphere to emit light equivalent to the *Light* spell or, once per dawn, the *Daylight* spell. As a Magic action while the orb is illuminated, I can command it to float 5 ft off the ground and follow 60 ft behind me. When grasped, it stops floating. If it can't move, it drops and the light winks out.",
	descriptionLong: "If I am within 60 ft of this small sphere of thick glass, I can command it to emanate light equivalent to that of the *Light* or *Daylight* spell (my choice). Once used, the *Daylight* effect can't be used again until the next dawn. As a Magic action while the orb is illuminated, I can command it to rise into the air and float no more than 5 ft off the ground until someone grasps it. If I move more than 60 ft from the hovering globe, it follows me until it is within 60 ft of me. It takes the shortest route to do so. If prevented from moving, the globe sinks gently to the ground and becomes inactive, and its light winks out.",
	descriptionFull: [
		"This small sphere of thick glass weighs 1 pound. If you are within 60 feet of it, you can command it to emanate light equivalent to that of the *Light* or *Daylight* spell (your choice). Once used, the *Daylight* effect can't be used again until the next dawn.",
		"You can issue another command as a Magic action to make the illuminated globe rise into the air and float no more than 5 feet off the ground. The globe hovers in this way until you or another creature grasps it. If you move more than 60 feet from the hovering globe, it follows you until it is within 60 feet of you. It takes the shortest route to do so. If prevented from moving, the globe sinks gently to the ground and becomes inactive, and its light winks out.",
	],
	weight: 1,
	action: [["action", ""]],
	usages: 1,
	recovery: "Dawn",
	additional: "Daylight",
	spellcastingBonus: [{
		name: "At Will on Driftglobe",
		spells: ["light"],
		selection: ["light"],
		firstCol: "atwill",
	}, {
		name: "1/Day on Driftglobe",
		spells: ["daylight"],
		selection: ["daylight"],
		firstCol: "onceday",
	}],
	spellChanges: {
		"light": {
			time: "",
			range: "Driftglobe",
			description: "Driftglobe sheds Bright Light in a 20-ft radius and Dim Light for an additional 20-ft radius",
			changes: "The spell can only affect the *Driftglobe*.",
		},
		"daylight": {
			time: "",
			range: "Driftglobe",
			description: "Driftglobe sheds 60-ft rad Bright sunlight \x26 60-ft rad Dim Light; dispels magical darkness of SL \u22643",
			changes: "The spell can only affect the *Driftglobe*.",
		},
	},
};
MagicItemsList["ear horn of hearing"] = {
	name: "Ear Horn of Hearing",
	source: [["DMG24", 256]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Implements", "Relics"],
	description: "While held up to my ear, this horn suppresses the effects of the Deafened condition on me.",
	descriptionFull: "While held up to your ear, this horn suppresses the effects of the Deafened condition on you.",
	weight: 1,
};
MagicItemsList["efreeti chain"] = {
	name: "Efreeti Chain",
	source: [["DMG24", 257]],
	type: "Armor (Chain Mail or Chain Shirt)",
	rarity: "Legendary",
	magicItemTable: "Armaments",
	attunement: true,
	description: "Select one of the choices.",
	descriptionFull: "While wearing this armor, you gain a +3 bonus to Armor Class, you have Immunity to Fire damage, and you know Primordial. In addition, you can stand on and move across molten rock as if it were solid ground.",
	languageProfs: ["Primordial"],
	savetxt: { immune: ["Fire"] },
	choicesNotInMenu: true,
	allowDuplicates: true,
	choices: ["Chain Shirt", "Chain Mail"],
	"chain shirt": {
		name: "Efreeti Chain Shirt",
		description: "While wearing this chain shirt, I gain a +3 bonus to Armor Class, have Immunity to Fire damage, and know Primordial. In addition, I can stand on and move across molten rock as if it were solid ground.",
		weight: 20,
		armorOptions: [{
			regExpSearch: /^(?=.*efreeti)(?=.*chain)(?=.*shirt).*$/i,
			name: "Efreeti Chain Shirt",
			source: [["DMG24", 257]],
			type: "medium",
			ac: "13+3",
			weight: 20,
			selectNow: true,
		}],
	},
	"chain mail": {
		name: "Efreeti Chain Mail",
		description: "While wearing this chain mail, I gain a +3 bonus to Armor Class, have Immunity to Fire damage, and know Primordial. In addition, I can stand on and move across molten rock as if it were solid ground.",
		weight: 55,
		armorOptions: [{
			regExpSearch: /^(?!.*(scale|plate|ring|shirt))(?=.*efreeti)(?=.*chain)(?=.*mail).*$/i,
			name: "Efreeti Chain Mail",
			source: [["DMG24", 257]],
			type: "heavy",
			ac: "16+3",
			stealthdis: true,
			weight: 55,
			strReq: 13,
			selectNow: true,
		}],
	},
};
MagicItemsList["enduring spellbook"] = {
	name: "Enduring Spellbook",
	source: [["DMG24", 257]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	description: "This spellbook, along with anything written on its pages, can't be damaged by fire or water. In addition, the spellbook doesn't deteriorate with age.",
	descriptionFull: "This spellbook, along with anything written on its pages, can't be damaged by fire or water. In addition, the spellbook doesn't deteriorate with age.",
	weight: 3,
};
var DMG24_EnspelledItems = { // For Enspelled Armor, Staff, and Weapon
	descriptionFullTable: [
		["Spell",     "",           "", "Save",   "Attack"],
		["**Level**", "**Rarity**", "", "**DC**", "**Bonus**"],
		["Cantrip",   "Uncommon  ",     "13",      " +5"],
		["   1   ",   "Uncommon  ",     "13",      " +5"],
		["   2   ",   "Rare",       "", "13",      " +5"],
		["   3   ",   "Rare",       "", "15",      " +7"],
		["   4   ",   "Very rare     ", "15",      " +7"],
		["   5   ",   "Very rare     ", "17",      " +9"],
		["   6   ",   "Legendary     ", "17",      " +9"],
		["   7   ",   "Legendary     ", "18",      "+10"],
		["   8   ",   "Legendary     ", "18",      "+10"],
	],
	choicesEntries: [
		{ level: 0, saveDC: 13, attackBonus: 5, rarity: "Uncommon" },
		{ level: 1, saveDC: 13, attackBonus: 5, rarity: "Uncommon" },
		{ level: 2, saveDC: 13, attackBonus: 5, rarity: "Rare" },
		{ level: 3, saveDC: 15, attackBonus: 7, rarity: "Rare" },
		{ level: 4, saveDC: 15, attackBonus: 7, rarity: "Very Rare" },
		{ level: 5, saveDC: 17, attackBonus: 9, rarity: "Very Rare" },
		{ level: 6, saveDC: 17, attackBonus: 9, rarity: "Legendary" },
		{ level: 7, saveDC: 18, attackBonus: 10, rarity: "Legendary" },
		{ level: 8, saveDC: 18, attackBonus: 10, rarity: "Legendary" },
	].map(function (entry) {
		if (entry.level === 0) {
			return Object.assign(entry, {
				name: "Cantrip",
				spellCantrip: "cantrip",
				keyName: "Cantrip (Uncommon)",
				spellString: "cantrip",
				limitedFeatureName: "cantrip",
				nameTestPart: "cantrip|0.{1,3}level|level 0",
			});
		} else {
			entry.name = "Level " + entry.level;
			return Object.assign(entry, {
				spellCantrip: "spell",
				keyName: entry.name + " (" + entry.rarity + ")",
				spellString: "level " + entry.level + " spell",
				limitedFeatureName: "lvl " + entry.level,
				nameTestPart: entry.level + ".{1,3}level|level " + entry.level,
			});
		}
	}),
};
MagicItemsList["enspelled armor"] = function (){
	var obj = {
		name: "Enspelled Armor",
		source: [["DMG24", 258]],
		type: "Armor (Any Light, Medium, or Heavy)",
		magicItemTable: ["Armaments"],
		attunement: true,
		description: "Select one of the choices.",
		descriptionFull: [
			"Bound into this armor is a spell of level 8 or lower. The spell is determined when the armor is created and must belong to the Abjuration or Illusion school of magic. The armor has 6 charges and regains 1d6 expended charges daily at dawn. While wearing the armor, you can expend 1 charge to cast its spell.",
			"The level of the spell bound into the armor determines the spell's saving throw DC and attack bonus, as well as the armor's rarity, as shown in the following table.",
			DMG24_EnspelledItems.descriptionFullTable,
		],
		allowDuplicates: true,
		choicesNotInMenu: true,
		choices: [],
	};
	DMG24_EnspelledItems.choicesEntries.forEach(function (entry) {
		obj.choices.push(entry.keyName);
		obj[entry.keyName.toLowerCase()] = {
			name: "Enspelled Armor (" + entry.name + ")",
			nameTest: RegExp("^(?=.*enspelled)(?=.*(" + entry.nameTestPart + "))(?=.*\\u180C).*$", "i"),
			rarity: entry.rarity,
			description: "Bound to this armor is a " + entry.spellString + " from the Abjuration or Illusion school of magic. The armor has 6 charges and regains 1d6 expended charges daily at dawn. While wearing the armor, I can expend 1 charge to cast its " + entry.spellCantrip + ". The " + entry.spellCantrip + "'s saving throw DC is " + entry.saveDC + ", and its attack bonus is +" + entry.attackBonus + ".",
			extraLimitedFeatures: [{
				name: "Enspelled Armor: " + entry.limitedFeatureName,
				usages: 6,
				recovery: "Dawn",
				additional: "regains d6",
			}],
			fixedDC: entry.saveDC,
			spellFirstColTitle: "Ch",
			allowUpCasting: entry.level === 0 ? true : undefined,
			spellcastingBonus: [{
				name: entry.level === 0 ? "Abjuration or Illusion cantrip" : "level " + entry.level + " Abjuration or Illusion",
				level: [entry.level, entry.level],
				school: ["Abjur", "Illus"],
				firstCol: 1,
			}],
			allowDuplicates: true,
			chooseGear: {
				type: "armor",
				prefixOrSuffix: ["between", "Enspelled", "(" + entry.name + ") \u180C"],
				itemName1stPage: ["suffix", "Enspelled"],
				descriptionChange: ["replace", "armor"],
			},
		};
	});
	return obj;
}();
MagicItemsList["enspelled staff"] = function (){
	var obj = {
		name: "Enspelled Staff",
		source: [["DMG24", 258]],
		type: "Staff",
		magicItemTable: ["Arcana", "Relics"],
		attunement: true,
		prerequisite: "Requires Attunement by a Spellcaster",
		prereqeval: function (v) { return v.isSpellcaster; },
		description: "Select one of the choices.",
		descriptionFull: [
			"Bound into this staff is a spell of level 8 or lower. The spell is determined when the staff is created and can be of any school of magic. The staff has 6 charges and regains 1d6 expended charges daily at dawn. While holding the staff, you can expend 1 charge to cast its spell. If you expend the staff's last charge, roll 1d20. On a 1, the staff loses its properties and becomes a nonmagical Quarterstaff.",
			"The level of the spell bound into the staff determines the spell's saving throw DC and attack bonus, as well as the staff's rarity, as shown in the following table.",
			DMG24_EnspelledItems.descriptionFullTable,
		],
		allowDuplicates: true,
		choicesNotInMenu: true,
		choices: [],
	};
	DMG24_EnspelledItems.choicesEntries.forEach(function (entry) {
		obj.choices.push(entry.keyName);
		obj[entry.keyName.toLowerCase()] = {
			name: "Enspelled Staff (" + entry.name + ")",
			nameTest: RegExp("^(?=.*enspelled)(?=.*staff)(?=.*(" + entry.nameTestPart + ")).*$", "i"),
			rarity: entry.rarity,
			description: "Bound to this staff is a " + entry.spellString + ". It has 6 charges and regains 1d6 expended charges daily at dawn. While holding the staff, I can expend 1 charge to cast its " + entry.spellCantrip + ". The " + entry.spellCantrip + "'s saving throw DC is " + entry.saveDC + ", and its attack bonus is +" + entry.attackBonus + ". If I expend the last charge, I roll 1d20. On a 1, the staff becomes a nonmagical Quarterstaff.",
			extraLimitedFeatures: [{
				name: "Enspelled Staff: " + entry.limitedFeatureName,
				usages: 6,
				recovery: "Dawn",
				additional: "regains d6",
			}],
			fixedDC: entry.saveDC,
			spellFirstColTitle: "Ch",
			allowUpCasting: entry.level === 0 ? true : undefined,
			spellcastingBonus: [{
				name: entry.spellString,
				level: [entry.level, entry.level],
				firstCol: 1,
			}],
			allowDuplicates: true,
		};
	});
	return obj;
}();
MagicItemsList["enspelled weapon"] = function (){
	var obj = {
		name: "Enspelled Weapon",
		source: [["DMG24", 258]],
		type: "Weapon (Any Simple or Martial)",
		magicItemTable: ["Armaments", "Implements"],
		attunement: true,
		description: "Select one of the choices.",
		descriptionFull: [
			"Bound into this weapon is a spell of level 8 or lower. The spell is determined when the weapon is created and must belong to the Conjuration, Divination, Evocation, Necromancy, or Transmutation school of magic. The weapon has 6 charges and regains 1d6 expended charges daily at dawn. While holding the weapon, you can expend 1 charge to cast its spell.",
			"The level of the spell bound into the weapon determines the spell's saving throw DC and attack bonus, as well as the weapon's rarity, as shown in the following table.",
			DMG24_EnspelledItems.descriptionFullTable,
		],
		allowDuplicates: true,
		choicesNotInMenu: true,
		choices: [],
	};
	DMG24_EnspelledItems.choicesEntries.forEach(function (entry) {
		obj.choices.push(entry.keyName);
		obj[entry.keyName.toLowerCase()] = {
			name: "Enspelled Weapon (" + entry.name + ")",
			nameTest: RegExp("^(?=.*enspelled)(?=.*(" + entry.nameTestPart + "))(?=.*\\uFEFF).*$", "i"),
			rarity: entry.rarity,
			description: "Bound to this weapon is a " + entry.spellString + " from the Conjuration, Divination, Evocation, Necromancy, or Transmutation school. The weapon has 6 charges and regains 1d6 daily at dawn. While holding the weapon, I can expend 1 charge to cast its " + entry.spellCantrip + ". The " + entry.spellCantrip + "'s saving throw DC is " + entry.saveDC + ", and its attack bonus is +" + entry.attackBonus + ".",
			extraLimitedFeatures: [{
				name: "Enspelled Weapon: " + entry.limitedFeatureName,
				usages: 6,
				recovery: "Dawn",
				additional: "regains d6",
			}],
			fixedDC: entry.saveDC,
			spellFirstColTitle: "Ch",
			allowUpCasting: entry.level === 0 ? true : undefined,
			spellcastingBonus: [{
				name: "Conj, Div, Evoc, Necro, or Trans",
				level: [entry.level, entry.level],
				school: ["Conj", "Div", "Evoc", "Necro", "Trans"],
				firstCol: 1,
			}],
			allowDuplicates: true,
			chooseGear: {
				type: "weapon",
				prefixOrSuffix: ["between", "Enspelled", "(" + entry.name + ") \uFEFF"],
				itemName1stPage: ["suffix", "Enspelled"],
				descriptionChange: false,
			},
		};
	});
	return obj;
}();
MagicItemsList["ersatz eye"] = {
	name: "Ersatz Eye",
	source: [["DMG24", 259]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This magical eye replaces a real one that was lost or removed. While the eye is embedded in my eye socket, I can see through the tiny orb as though it were my natural eye. As a Magic action, I can insert or remove the eye, and it can't be removed against my will while I am alive.",
	descriptionFull: "This magical eye replaces a real one that was lost or removed. While the *Ersatz Eye* is embedded in your eye socket, you can see through the tiny orb as though it were your natural eye. You can insert or remove the *Ersatz Eye* as a Magic action, and it can't be removed against your will while you are alive.",
	action: [["action", ""]],
};
MagicItemsList["executioner's axe"] = {
	name: "Executioner's Axe",
	nameTest: /executioner.+(axe|\uFEFF)/i,
	source: [["DMG24", 259]],
	type: "Weapon (Battleaxe, Greataxe, Halberd, or Handaxe)",
	rarity: "Very Rare",
	magicItemTable: "Armaments",
	description: "I gain a +1 bonus to attack rolls and damage rolls made with this magic weapon. Any Humanoid that I hit with the weapon takes an extra 2d6 Slashing damage, and I gain Temporary Hit Points equal to the extra damage dealt.",
	descriptionFull: [
		"You gain a +1 bonus to attack rolls and damage rolls made with this magic weapon.",
		"Any Humanoid you hit with the weapon takes an extra 2d6 Slashing damage, and you gain Temporary Hit Points equal to the extra damage dealt.",
	],
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Executioner's", "\uFEFF"],
		itemName1stPage: ["suffix", "Executioner's"],
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isMeleeWeapon || !/axe|halberd/i.test(v.baseWeaponName);
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isMeleeWeapon && /axe|halberd/i.test(v.baseWeaponName) && /executioner/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description += (fields.Description ? "; " : "") + "Humanoids: +2d6 Slashing dmg, I gain equal Temp HP";
				};
			},
			'If I include the word "Executioner" in a the name of a Battleaxe, Greataxe, Halberd, or Handaxe, it will be treated as the magic weapon Executioner\'s Axe. It adds +1 to hit and damage and deals +2d6 Slashing damage to Humanoids, and I gain Temporary Hit Points equal to the extra damage dealt.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isMeleeWeapon && /axe|halberd/i.test(v.baseWeaponName) && /executioner/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				};
			},
			"",
		],
	},
};
MagicItemsList["hag eye"] = {
	name: "Hag Eye",
	source: [["DMG24", 265]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: ["Arcana", "Implements"],
	description: "This eye has 3 charges and regains all at dawn. While worn or held, I can use 1 charge to cast *Darkvision* (targeting myself only) or *See Invisibility*. As a Magic action, any hags belonging to the coven that created this *Hag Eye* can see what it sees while they maintain Concentration.",
	descriptionFull: [
		"A *Hag Eye* has 3 charges. While wearing or holding this item, you can expend 1 charge to cast *Darkvision* (targeting yourself only) or *See Invisibility*. The *Hag Eye* regains all expended charges daily at dawn.",
		"***Coven Sensor***. The *Hag Eye* is usually entrusted to a hag's minion for safekeeping and transport. As a Magic action, a hag who belongs to the coven that created the *Hag Eye* can see what the *Hag Eye* sees if the hag and the *Hag Eye* are on the same plane of existence. This effect lasts as long as the hag maintains Concentration. Multiple hags in the coven can see through the *Hag Eye* simultaneously.",
		"***Creating a Hag Eye***. Only a hag coven can craft this item, which is made from a real eye coated in varnish and often fitted to a pendant or another wearable item. A hag coven can have only one *Hag Eye* at a time, and creating a new one requires all three members of the coven to perform a special rite. This rite takes 1 hour, and the hags can't perform it if one or more of them has the Incapacitated condition. If the hags take any other actions during this rite, the rite fails and ends.",
	],
	usages: 3,
	recovery: "Dawn",
	spellFirstColTitle: "Ch",
	spellcastingBonus: [{
		name: "Hag Eye",
		spells: ["darkvision", "see invisibility"],
		selection: ["darkvision", "see invisibility"],
		times: 2,
		firstCol: 1,
	}],
	spellChanges: {
		"darkvision": {
			description: "I have Darkvision 150 ft for the duration",
			range: "Self",
			changes: "When I use a *Hag Eye* to cast *Darkvision*, I can only target myself.",
		},
	},
};
MagicItemsList["hat of vermin"] = {
	name: "Hat of Vermin",
	source: [["DMG24", 267]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	description: "This hat has 3 charges and regains all at dawn. As a Magic action while holding it, I can expend 1 charge to summon my choice of a **Bat**, a **Frog**, or a **Rat** in the hat. It acts as an ordinary creature of its kind, is Indifferent to me, and isn't under my control. The creature disappears after 1 hour or when it drops to 0 HP.",
	descriptionFull: "This hat has 3 charges. While holding the hat, you can take a Magic action to expend 1 charge and summon your choice of a **Bat**, a **Frog**, or a **Rat**. The summoned creature magically appears in the hat and tries to get away from you as quickly as possible. The creature is Indifferent toward you and other creatures, and it isn't under your control. It behaves as an ordinary creature of its kind and disappears after 1 hour or when it drops to 0 Hit Points. The hat regains all expended charges daily at dawn.",
	usages: 3,
	recovery: "Dawn",
	action: [["action", ""]],
};
MagicItemsList["hat of wizardry"] = {
	name: "Hat of Wizardry",
	source: [["DMG24", 267]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	attunement: true,
	prerequisite: "Requires Attunement by a Wizard",
	prereqeval: function (v) {
		return !!classes.known.wizard;
	},
	description: "I can use this cone-shaped hat as a Spellcasting Focus for my Wizard spells. As a Magic action once per Long Rest, I can use it to attempt to cast a Wizard cantrip with a casting time of an action that I don't know. To do so, I must make a DC 10 Arcana check. If I fail, I waste the use of the property and my action.",
	descriptionFull: [
		"This cone-shaped hat is adorned with moons and stars. While you are wearing it, you gain the following benefits.",
		"***Spellcasting Focus***. You can use the hat as a Spellcasting Focus for your Wizard spells.",
		"***Unknown Spell***. As a Magic action, you can try to cast a cantrip that you don't know. The cantrip must be on the Wizard spell list and have a casting time of an action, and you make a DC 10 Intelligence (Arcana) check. On a successful check, you cast the spell. On a failed check, the spell fails, and the action used to cast the spell is wasted. In either case, you can't use this property again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	spellcastingAbility: "wizard",
	spellFirstColTitle: "",
	spellcastingPreparedCantrips: { "class": "wizard" },
	allowUpCasting: true,
	spellcastingBonus: [{
		name: 'Enable "Prepare cantrips"',
		spells: [],
	}],
	calcChanges: {
		spellList: [function (spList, spName, spType) {
			if (spName.indexOf("hat of wizardry") !== -1) {
				var allWizardCantrips = CreateSpellList({ "class": "wizard", level: [0, 0] });

				// Remove spells that do not have a casting time of an action
				var actionWizardCantrips = allWizardCantrips.filter(function (spellName) {
					return /\bAct(ion)?|1 a(ct)?/i.test(SpellsList[spellName].time);
				});

				var allSpellsKnown = [];
				for (var sCast in CurrentSpells) {
					if (sCast.refType === "item") continue;
					var oCast = CurrentSpells[sCast];
					if (oCast.selectCa) allSpellsKnown = allSpellsKnown.concat(oCast.selectCa);
					if (oCast.selectBo) allSpellsKnown = allSpellsKnown.concat(oCast.selectBo);
				};
				var knownCantrips = OrderSpells(allSpellsKnown, "single", false, false, 0);

				// Remove the already known cantrips, from any source except magic items
				var cantripsToAdd = actionWizardCantrips.filter(function (spellName){
					return knownCantrips.indexOf(spellName) === -1;
				});

				spList.spells = (spList.spells || []).concat(cantripsToAdd);
			};
		}],
		spellAdd: [function (spellKey, spellObj, spName, isDuplicate) {
			if (spName.indexOf("hat of wizardry") !== -1) {
				spellObj.firstCol = "";
			};
		}],
	},
};
MagicItemsList["heward's handy spice pouch"] = {
	name: "Heward's Handy Spice Pouch",
	source: [["DMG24", 269]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This empty belt pouch has 10 charges and regains 1d6+4 at dawn. As a Magic action while holding it, I can expend 1 charge, name any nonmagical food seasoning (such as salt, pepper, saffron, or cilantro), and remove a pinch of that seasoning from the pouch. A pinch is enough to season a single meal.",
	descriptionFull: "This belt pouch appears empty and has 10 charges. While holding the pouch, you can take a Magic action to expend 1 charge, name any nonmagical food seasoning (such as salt, pepper, saffron, or cilantro), and remove a pinch of the desired seasoning from the pouch. A pinch is enough to season a single meal. The pouch regains 1d6 + 4 expended charges daily at dawn.",
	usages: 10,
	recovery: "Dawn",
	additional: "regains 1d6+4",
	weight: 1,
	action: [["action", ""]],
};
MagicItemsList["horn of silent alarm"] = {
	name: "Horn of Silent Alarm",
	source: [["DMG24", 270]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This horn has 4 charges and regains 1d4 expended charges daily at dawn. As a Magic action, I can blow the horn while expending 1 charge. One creature of my choice hears the horn's blare, provided that the creature is within 600 ft of the horn. No other creature hears the horn.",
	descriptionFull: "This horn has 4 charges and regains 1d4 expended charges daily at dawn. As a Magic action, you can blow the horn while expending 1 charge. One creature of your choice hears the horn's blare, provided that creature is within 600 feet of the horn. No other creature hears the horn.",
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	weight: 2,
	action: [["action", ""]],
};
MagicItemsList["instrument of illusions"] = {
	name: "Instrument of Illusions",
	source: [["DMG24", 271]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	attunement: true,
	description: "Select one of the choices.",
	descriptionFull: "While you are playing this musical instrument, you can take a Magic action to create harmless, illusory visual effects within a 5-foot Emanation originating from the instrument. If you are a Bard, the size of the Emanation increases to 15 feet. Sample visual effects include luminous musical notes, a spectral dancer, butterflies, and gently falling snow. The magical effects have neither substance nor sound, and they are obviously illusory. The effects end when you stop playing.",
	weight: 3,
	choices: ["Bard (15-ft Emanation)", "Not a Bard (5-ft Emanation)"],
	selfChoosing: function () {
		return classes.known.bard ? "bard (15-ft emanation)" : "not a bard (5-ft emanation)";
	},
	"bard (15-ft emanation)": {
		name: "Instrument of Illusions \uFEFF",
		description: "As a Magic action while playing this instrument, I can create harmless, illusory visual effects in a 15-ft Emanation originating from the instrument. The magical effects have neither substance nor sound, and they are obviously illusory. The effects end when I stop playing.",
	},
	"not a bard (5-ft emanation)": {
		name: "Instrument of Illusions \uFEFF\uFEFF",
		description: "As a Magic action while playing this instrument, I can create harmless, illusory visual effects in a 5-ft Emanation originating from the instrument. The magical effects have neither substance nor sound, and they are obviously illusory. The effects end when I stop playing.",
	},
};
MagicItemsList["instrument of scribing"] = {
	name: "Instrument of Scribing",
	source: [["DMG24", 271]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	attunement: true,
	description: "Select one of the choices.",
	descriptionFull: "This musical instrument has 3 charges and regains all expended charges daily at dawn. While you are playing it, you can take a Magic action to expend 1 charge and write a magical message on a nonmagical object or surface that you can see within 30 feet of yourself. The message can be up to six words long and is written in a language you know. If you are a Bard, you can scribe an additional seven words and make the message glow faintly, allowing it to be seen in nonmagical Darkness. Casting the *Dispel Magic* spell on the message erases it. Otherwise, the message fades away after 24 hours.",
	weight: 3,
	usages: 3,
	recovery: "Dawn",
	choices: ["Bard (13 words, glowing)", "Not a Bard (6 words)"],
	selfChoosing: function () {
		return classes.known.bard ? "bard (13 words, glowing)" : "not a bard (6 words)";
	},
	"bard (13 words, glowing)": {
		name: "Instrument of Scribing \uFEFF",
		description: "This instrument has 3 charges, regaining all at dawn. As a Magic action while playing it, I can use 1 charge to write a message of 13 words on a nonmagical surface I can see in 30 ft. I can make the text glow, causing it to be visible in Darkness. *Dispel Magic* erases the message, otherwise it fades away after 24 hours.",
	},
	"not a bard (6 words)": {
		name: "Instrument of Scribing \uFEFF\uFEFF",
		description: "TThis instrument has 3 charges, regaining all at dawn. As a Magic action while playing it, I can expend 1 charge to write a message of 6 words in a language I know on a nonmagical surface that I can see within 30 ft. *Dispel Magic* erases the message, otherwise it fades away after 24 hours.",
	},
};
MagicItemsList["instrument of the bards"] = function () {
	var obj = {
		name: "Instrument of the Bards",
		source: [["DMG24", 272]],
		type: "Wondrous Item",
		attunement: true,
		prerequisite: "Requires Attunement by a Bard",
		prereqeval: function (v) {
			return !!classes.known.bard;
		},
		description: "I can play this superior instrument to cast one of its spells. The spells use my spellcasting ability and spell save DC. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. See Spell Sheet page.",
		descriptionFull: [
			"An *Instrument of the Bards* is superior to an ordinary instrument in every way. Seven types of these instruments exist, each named after a bard college. The following table lists the spells common to all instruments, as well as the spells specific to each one and its rarity. A creature that attempts to play the instrument without being attuned to it must succeed on a DC 15 Wisdom saving throw or take 2d4 Psychic damage.",
			"You can play the instrument to cast one of its spells. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
			[
				["Instrument", "", "Rarity", "", "Spells"],
				["All", "", "", "\u2014", "", "*Fly*, *Invisibility*, *Levitate*, *Protection from Evil and Good*, plus the spells listed for the particular instrument"],
				["Anstruth harp", "", "Very Rare", "*Cure Wounds* (level 5), *Ice Storm*, *Wall of Thorns*"],
				["Canaith mandolin", "", "Rare", "", "*Cure Wounds* (level 3), *Dispel Magic*, *Protection from Energy* (Lightning damage only)"],
				["Cli lyre", "", "", "Rare", "", "*Stone Shape*, *Wall of Fire*, *Wind Wall*"],
				["Doss lute    ", "", "Uncommon", "*Animal Friendship*, *Protection from Energy* (Fire damage only), *Protection from Poison*"],
				["Fochlucan bandore", "Uncommon", "*Entangle*, *Faerie Fire*, *Shillelagh*, *Speak with Animals*"],
				["Mac-Fuirmidh cittern", "Uncommon", "*Barkskin*, *Cure Wounds*, *Fog Cloud*"],
				["Ollamh harp", "", "Legendary", "*Confusion*, *Control Weather*, *Fire Storm*"],
			],
		],
		weight: 3,
		choices: [],
	};

	var commonSpellList = ["fly", "invisibility", "levitate", "protection from evil and good"];

	[
		{ name: "Anstruth Harp", rarity: "Very Rare", spellList: ["cure wounds", "ice storm", "wall of thorns"], spellChanges: {
			"cure wounds": {
				name: "Cure Wounds (level 5)",
				description: "1 creature heals 10d8+spellcasting ability modifier HP",
				changes: "When using the *Anstruth Harp* to cast *Cure Wounds*, it is cast at level 5.",
			},
		} },
		{ name: "Canaith Mandolin", rarity: "Rare", spellList: ["cure wounds", "dispel magic", "protection from energy"], spellChanges: {
			"cure wounds": {
				name: "Cure Wounds (level 3)",
				description: "1 creature heals 6d8+spellcasting ability modifier HP",
				changes: "When using the *Canaith Mandolin* to cast *Cure Wounds*, it is cast at level 3.",
			},
			"protection from energy": {
				description: "1 willing creature gains Resistance to Lightning damage",
				changes: "When using the *Canaith Mandolin* to cast *Protection from Energy*, it can only grant Resistance to Lightning damage.",
			},
		} },
		{ name: "Cli Lyre", rarity: "Rare", spellList: ["stone shape", "wall of fire", "wind wall"] },
		{ name: "Doss Lute", rarity: "Uncommon", spellList: ["animal friendship", "protection from energy", "protection from poison"], spellChanges: {
			"protection from energy": {
				description: "1 willing creature gains Resistance to Fire damage",
				changes: "When using the *Doss Lute* to cast *Protection from Energy*, it can only grant Resistance to Fire damage.",
			},
		} },
		{ name: "Fochlucan Bandore", rarity: "Uncommon", spellList: ["entangle", "faerie fire", "shillelagh", "speak with animals"] },
		{ name: "Mac-Fuirmidh Cittern", rarity: "Uncommon", spellList: ["barkskin", "cure wounds", "fog cloud"] },
		{ name: "Ollamh Harp", rarity: "Legendary", spellList: ["confusion", "control weather", "fire storm"] },
	].forEach(function (instrumentDetails) {
		var name = instrumentDetails.name;
		var rarity = instrumentDetails.rarity;
		var spellList = instrumentDetails.spellList;
		var spellChanges = instrumentDetails.spellChanges;

		var choiceName = name + "(" + rarity + ")";
		obj.choices.push(choiceName);

		var fullSpellList = commonSpellList.concat(spellList);

		var choiceObject = {
			name: name + " [Instrument of the Bards]",
			sortname: "Instrument of the Bards, " + name,
			rarity: rarity,
			spellcastingBonus: [{
				name: "Once per dawn",
				spells: fullSpellList,
				selection: fullSpellList,
				firstCol: "onceday",
				times: fullSpellList.length,
				spellcastingAbility: "class",
			}],
		};

		if (spellChanges) {
			choiceObject.spellChanges = spellChanges;
		}

		obj[choiceName.toLowerCase()] = choiceObject;
	})

	return obj;
}();
MagicItemsList["keoghtom's ointment"] = {
	name: "Keoghtom's Ointment",
	source: [["DMG24", 275]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: "Relics",
	description: "This glass jar, 3 inches in diameter, contains 1d4+1 doses of a thick mixture that smells faintly of aloe. As a Utilize action, I can swallow one dose of the ointment or apply it to a creature within 5 ft. The creature that receives it regains 2d8+2 Hit Points and ceases to be Poisoned.",
	descriptionFull: [
		"This glass jar, 3 inches in diameter, contains 1d4 + 1 doses of a thick mixture that smells faintly of aloe. The jar and its contents weigh 1/2 pound.",
		"As a Utilize action, you can swallow one dose of the ointment or apply it to a creature within 5 feet of yourself. The creature that receives it regains 2d8 + 2 Hit Points and ceases to have the Poisoned condition.",
	],
	weight: 0.5,
	usages: " ", // Intentionally left blank
	additional: "1d4+1 doses",
	recovery: "\u2013",
};
MagicItemsList["lock of trickery"] = {
	name: "Lock of Trickery",
	source: [["DMG24", 275]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This lock appears to be an ordinary Lock and comes with a single key. The tumblers in this lock magically adjust to thwart burglars. Without the key, a creature can use Thieves' Tools to pick this lock with a successful DC 15 Dexterity (Sleight of Hand) check, but has Disadvantage on the check.",
	descriptionFull: "This lock appears to be an ordinary Lock (of the type described in chapter 6 of the Player's Handbook) and comes with a single key. The tumblers in this lock magically adjust to thwart burglars. Dexterity checks made to pick the lock have Disadvantage.",
	weight: 1,
};
MagicItemsList["lute of thunderous thumping"] = {
	name: "Lute of Thunderous Thumping",
	source: [["DMG24", 275]],
	type: "Weapon (Club)",
	rarity: "Very Rare",
	magicItemTable: ["Armaments", "Implements"],
	description: [
		"This reinforced lute can be wielded as a magic Club that deals +2d8 Thunder damage.",
		"##Sing and Swing##. Bards can use their Charisma modifier instead of their Strength modifier when making a melee attack roll with the lute, provided they sing or hum while making the attack.",
	],
	descriptionFull: [
		"This reinforced lute can be wielded as a magic Club that deals an extra 2d8 Thunder damage on a hit.",
		"***Sing and Swing***. If you're a Bard, you can use your Charisma modifier instead of your Strength modifier when making a melee attack roll with the lute, provided you sing or hum while making the attack.",
	],
	weight: 2,
	weaponOptions: [{
		baseWeapon: "club",
		regExpSearch: /^(?=.*lute)(?=.*thunderous)(?=.*thumping).*$/i,
		name: "Lute of Thunderous Thumping",
		source: [["DMG24", 275]],
		description: "Light; +2d8 Thunder damage",
		selectNow: true,
	}],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (classes.known.bard && fields.Mod === 1 && What("Cha Mod") > What("Str Mod")) {
					fields.Mod = 6;
				};
			},
			"If I'm a Bard, I can use Charisma instead of Strength for this lute's attacks.",
		],
	},
};
MagicItemsList["mariner's armor"] = {
	name: "Mariner's Armor",
	nameTest: /mariner.+(armou?r|\u180C)/i,
	source: [["DMG24", 278]],
	type: "Armor (Any Light, Medium, or Heavy)",
	rarity: "Uncommon",
	magicItemTable: ["Armaments", "Relics"],
	description: "While wearing this armor decorated with fish and shell motifs, I have a Swim Speed equal to my Speed. If I start my turn underwater with 0 Hit Points, I immediately regain 1d4 Hit Points. The armor can't heal anyone again until the next dawn.",
	descriptionFull: [
		"While wearing this armor, you have a Swim Speed equal to your Speed. In addition, if you start your turn underwater with 0 Hit Points, you immediately regain 1d4 Hit Points. The armor can't heal anyone again until the next dawn.",
		"The armor is decorated with fish and shell motifs.",
	],
	usages: 1,
	recovery: "Dawn",
	speed: {
		swim: { spd: "walk", enc: "walk" },
	},
	allowDuplicates: true,
	chooseGear: {
		type: "armor",
		prefixOrSuffix: ["between", "Mariner's", "\u180C"],
		itemName1stPage: ["suffix", "Mariner's"],
		descriptionChange: ["replace", "armor"],
	},
};
MagicItemsList["moon-touched sword"] = {
	name: "Moon-Touched Sword",
	nameTest: /moon.touched.+(sword|\uFEFF)/i,
	source: [["DMG24", 280]],
	type: "Weapon (Glaive, Greatsword, Longsword, Rapier, Scimitar, or Shortsword)",
	rarity: "Common",
	magicItemTable: ["Armaments", "Implements"],
	description: "In Darkness, the unsheathed blade of this weapon sheds moonlight, creating Bright Light in a 15-ft radius and Dim Light for an additional 15 ft.",
	descriptionFull: "In Darkness, the unsheathed blade of this weapon sheds moonlight, creating Bright Light in a 15-foot radius and Dim Light for an additional 15 feet.",
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Moon-Touched", "\uFEFF"],
		itemName1stPage: ["suffix", "Moon-Touched"],
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isMeleeWeapon || !/glaive|rapier|scimitar|sword/i.test(v.baseWeaponName);
		},
	},
};
MagicItemsList["mystery key"] = {
	name: "Mystery Key",
	source: [["DMG24", 280]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "A question mark is worked into the head of this key. The key has a 5% chance of unlocking any lock into which it's inserted. Once it unlocks something, the key disappears.",
	descriptionFull: "A question mark is worked into the head of this key. The key has a 5 percent chance of unlocking any lock into which it's inserted. Once it unlocks something, the key disappears.",
};
MagicItemsList["nature's mantle"] = {
	name: "Nature's Mantle",
	source: [["DMG24", 280]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: ["Implements", "Relics"],
	attunement: true,
	prerequisite: "Requires Attunement by a Druid or Ranger",
	prereqeval: function (v) {
		return !!classes.known.druid || !!classes.known.ranger;
	},
	description: "This cloak shifts color and texture to blend with the terrain surrounding me. While wearing the cloak, I can use it as a Spellcasting Focus for my Druid and Ranger spells. While I am in an area that is Lightly Obscured, I can Hide as a Bonus Action even if I am being directly observed.",
	descriptionFull: [
		"This cloak shifts color and texture to blend with the terrain surrounding you. While wearing the cloak, you can use it as a Spellcasting Focus for your Druid and Ranger spells.",
		"While you are in an area that is Lightly Obscured, you can Hide as a Bonus Action even if you are being directly observed.",
	],
	action: [["bonus action", " (Hide)"]],
};
MagicItemsList["orb of direction"] = {
	name: "Orb of Direction",
	source: [["DMG24", 283]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: [
		"This orb can be used as an Arcane Focus.",
		"As a Magic action while holding the orb, I can determine which way is magnetic north. Nothing happens if the orb is used in a location that has no magnetic north.",
	],
	descriptionFull: [
		"This orb can be used as an Arcane Focus.",
		"While holding this orb, you can take a Magic action to determine which way is magnetic north. Nothing happens if the orb is used in a location that has no magnetic north.",
	],
	weight: 3,
	action: [["action", ""]],
};
MagicItemsList["orb of time"] = {
	name: "Orb of Time",
	source: [["DMG24", 284]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: [
		"This orb can be used as an Arcane Focus.",
		"As a Magic action while holding the orb, I can determine whether it is morning, afternoon, evening, or nighttime. This property functions only on the Material Plane.",
	],
	descriptionFull: [
		"This orb can be used as an Arcane Focus.",
		"While holding the orb, you can take a Magic action to determine whether it is morning, afternoon, evening, or nighttime. This property functions only on the Material Plane.",
	],
	weight: 3,
	action: [["action", ""]],
};
MagicItemsList["perfume of bewitching"] = {
	name: "Perfume of Bewitching",
	source: [["DMG24", 284]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "As a Magic action, I can apply the magic perfume in this tiny vial to myself. For the next hour, I have Advantage on all Charisma (Deception and Persuasion) checks made to influence a creature within 5 ft of me.",
	descriptionFull: "This tiny vial contains magic perfume, enough for one use. You can take a Magic action to apply the perfume to yourself, and its effect lasts 1 hour. For the duration, you have Advantage on all Charisma (Deception and Persuasion) checks made to influence a creature within 5 feet of yourself.",
	action: [["action", ""]],
};
MagicItemsList["pipe of smoke monsters"] = {
	name: "Pipe of Smoke Monsters",
	source: [["DMG24", 285]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "As a Magic action while smoking this pipe, I can exhale a puff of smoke that takes the form of a creature, such as a dragon, a flumph, or a slaad. The form must be small enough to fit in a 1-ft cube and loses its shape after a few seconds, becoming an ordinary puff of smoke.",
	descriptionFull: "While smoking this pipe, you can take a Magic action to exhale a puff of smoke that takes the form of a creature, such as a dragon, a flumph, or a slaad. The form must be small enough to fit in a 1-foot cube and loses its shape after a few seconds, becoming an ordinary puff of smoke.",
};
MagicItemsList["pole of angling"] = {
	name: "Pole of Angling",
	source: [["DMG24", 286]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Implements",
	description: "This item functions as a Pole. As a Magic action while holding it, I can cause it to transform into a fishing pole with a hook, a line, and a reel, or have the fishing pole revert to a Pole.",
	descriptionFull: "This item functions as a Pole. While holding it, you can take a Magic action to cause it to transform into a fishing pole with a hook, a line, and a reel, or have the fishing pole revert to a Pole.",
	weight: 7,
	action: [["action", ""]],
};
MagicItemsList["pole of collapsing"] = {
	name: "Pole of Collapsing",
	source: [["DMG24", 286]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Implements",
	description: "This item functions as a Pole. As a Magic action while holding it, I can collapse it into a 1-ft-long rod for ease of storage (the pole's weight doesn't change) or cause the 1-ft-long rod to revert to a Pole. The rod elongates only as far as the surrounding space allows.",
	descriptionFull: "This item functions as a Pole. While holding it, you can take a Magic action to collapse it into a 1-foot-long rod for ease of storage (the pole's weight doesn't change) or cause the 1-foot-long rod to revert to a Pole. The rod elongates only as far as the surrounding space allows.",
	weight: 7,
	action: [["action", ""]],
};
MagicItemsList["potion of comprehension"] = {
	name: "Potion of Comprehension",
	source: [["DMG24", 287]],
	type: "Potion",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "As a Bonus Action, I can drink this potion or administer it to another. The consumer gains the effect of *Comprehend Languages*: For 1 hour, understand the literal meaning of any language heard or seen signed, or visible written text touched. This potion's liquid is clear with bits of salt and soot swirling in it.",
	descriptionFull: [
		"When you drink this potion, you gain the effect of the *Comprehend Languages* spell for 1 hour.",
		"This potion's liquid is a clear concoction with bits of salt and soot swirling in it.",
	],
	weight: 0.5,
};
MagicItemsList["potion of fire breath"] = {
	name: "Potion of Fire Breath",
	source: [["DMG24", 287]],
	type: "Potion",
	rarity: "Uncommon",
	magicItemTable: "Arcana",
	description: "As a Bonus Action, I can drink this potion or administer it to another. For the next hour as a Bonus Action, the consumer can deal 4d6 fire damage to a creature within 30 ft, but it can make a Dex save DC 13 to halve this damage. This can be done 3 times. This potion's orange liquid flickers and smoke fills the container.",
	descriptionLong: [
		"As a Bonus Action, I can drink this potion or administer it to another. After drinking this potion, the consumer can take a Bonus Action to exhale fire at a target within 30 ft of themselves. The target makes a DC 13 Dexterity saving throw, taking 4d6 Fire damage on a failed save or half as much damage on a successful one. The effect ends after the consumer exhales the fire three times or when 1 hour has passed.",
		"This potion's orange liquid flickers, and smoke fills the top of the container and wafts out whenever it is opened.",
	],
	descriptionFull: [
		"After drinking this potion, you can take a Bonus Action to exhale fire at a target within 30 feet of yourself. The target makes a DC 13 Dexterity saving throw, taking 4d6 Fire damage on a failed save or half as much damage on a successful one. The effect ends after you exhale the fire three times or when 1 hour has passed.",
		"This potion's orange liquid flickers, and smoke fills the top of the container and wafts out whenever it is opened.",
	],
	weight: 0.5,
};
MagicItemsList["potion of greater invisibility"] = {
	name: "Potion of Greater Invisibility",
	source: [["DMG24", 288]],
	type: "Potion",
	rarity: "Very Rare",
	magicItemTable: "Arcana",
	description: "As a Bonus Action, I can drink this potion or administer it to another. The consumer gains the Invisible condition for 1 hour. This potion's container looks empty but feels as though it holds liquid.",
	descriptionFull: "This potion's container looks empty but feels as though it holds liquid. When you drink the potion, you have the Invisible condition for 1 hour.",
	weight: 0.5,
};
MagicItemsList["potion of pugilism"] = {
	name: "Potion of Pugilism",
	source: [["DMG24", 289]],
	type: "Potion",
	rarity: "Uncommon",
	magicItemTable: "Armaments",
	description: "As a Bonus Action, I can drink this potion or administer it to another. For the next 10 minutes each Unarmed Strike that the consumer makes deals an extra 1d6 Force damage on a hit. This potion is a thick green fluid that tastes like spinach.",
	descriptionFull: [
		"After you drink this potion, each Unarmed Strike you make deals an extra 1d6 Force damage on a hit. This effect lasts 10 minutes.",
		"This potion is a thick green fluid that tastes like spinach.",
	],
	weight: 0.5,
};
MagicItemsList["pot of awakening"] = {
	name: "Pot of Awakening",
	source: [["DMG24", 289]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Relics"],
	description: "If I plant an ordinary shrub in this 10 lb clay pot and let it grow for 30 days, the shrub magically transforms into an **Awakened Shrub** at the end of that time, but its roots destroy the pot when it awakens. The shrub is Friendly towards me and obeys my commands. Absent commands from me, it does nothing.",
	descriptionFull: [
		"If you plant an ordinary shrub in this 10-pound clay pot and let it grow for 30 days, the shrub magically transforms into an **Awakened Shrub** at the end of that time. When the shrub awakens, its roots break the pot, destroying it.",
		"The awakened shrub is Friendly toward you and obeys your commands. Absent commands from you, it does nothing.",
	],
	weight: 10,
};
MagicItemsList["prosthetic limb"] = {
	name: "Prosthetic Limb",
	source: [["DMG24", 290]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This magic item replaces a lost limb, like a hand, an arm, a foot, a leg, or a similar body part. While the prosthetic is attached, it functions identically to the part it replaces. As a Magic action, I can detach or reattach it. It can't be removed against my will while I'm alive.",
	descriptionFull: "This magic item replaces a lost limb\u2014a hand, an arm, a foot, a leg, or a similar body part. While the prosthetic is attached, it functions identically to the part it replaces. You can detach or reattach it as a Magic action, and it can't be removed against your will while you are alive.",
	action: [["action", " (attach/detach)"]],
};
MagicItemsList["rival coin"] = {
	name: "Rival Coin",
	source: [["DMG24", 296]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: "Arcana",
	description: "As a Magic action once per dawn, I can toss this gold coin with famous rivals on each side. **Heads**. A creature that I can see " + (typePF ? "" : "with") + "in 60 ft takes 2d4 Psychic damage and has Disadv" + (typePF ? "" : "antage") + " on its next attack roll before the end of its next turn. It can make a DC 13 Wis" + (typePF ? "" : "dom") + " save to take half damage only. **Tails**. I take 1d4 Psychic damage.",
	descriptionFull: [
		'This gold coin has a creature embossed on each side. The two depicted creatures must be famous rivals or enemies of each other. For example, a Rival Coin might show Iggwilv on one side and Mordenkainen on the other, or Venger on one side and Tiamat on the other. One of these figures is on the "heads" side of the coin, the other on the "tails" side.',
		"The coin has 1 charge and regains its expended charge daily at dawn. You can take a Magic action to toss the coin, expending its charge. Roll any die to determine whether the coin comes up heads (on an even number) or tails (on an odd number). The roll also determines the effect:",
		" \u2022 **Heads**. Target one creature you can see within 60 feet of yourself. The target makes a DC 13 Wisdom saving throw. On a failed save, the target takes 2d4 Psychic damage and has Disadvantage on the next attack roll it makes before the end of its next turn. On a successful save, the target takes half as much damage only.",
		" \u2022 **Tails**. You take 1d4 Psychic damage.",
	],
	usages: 1,
	recovery: "Dawn",
	action: [["action", ""]],
};
MagicItemsList["rod of the pact keeper"] = {
	name: "Rod of the Pact Keeper",
	nameTest: /^(?=.*pact.keeper)(?=.*(arcane focus|crystal|orb|rod|staff|wand)).*$/i,
	source: [["DMG24", 301]],
	type: "Rod",
	magicItemTable: "Arcana",
	attunement: true,
	prerequisite: "Requires Attunement by a Warlock",
	prereqeval: function (v) { return !!classes.known.warlock; },
	description: "Select one of the choices.",
	descriptionFull: [
		"While holding this rod, you gain a bonus to spell attack rolls and to the saving throw DCs of your Warlock spells. The bonus is determined by the rod's rarity: Uncommon (+1), Rare (+2), or Very Rare (+3).",
		"In addition, you can regain one spell slot as a Magic action while holding the rod. You can't use this property again until you finish a Long Rest.",
	],
	limfeaname: "Rod of the Pact Keeper (regain spell slot)",
	usages: 1,
	recovery: "Long Rest",
	action: [["action", ""]],
	weight: 2,
	allowDuplicates: true,
	choices: ["+1 Rod of the Pact Keeper (Uncommon)", "+2 Rod of the Pact Keeper (Rare)", "+3 Rod of the Pact Keeper (Very Rare)"],
	"+1 rod of the pact keeper (uncommon)": {
		name: "Rod of the Pact Keeper +1",
		nameTest: /^(?=.*pact.keeper)(?=.*(arcane focus|crystal|orb|rod|staff|wand))(?=.*\+1)(?!.*\+[23]).*$/i,
		rarity: "Uncommon",
		description: [
			"While holding this arcane focus, I gain a +1 bonus to spell attack rolls and saving throw DCs of my Warlock spells.",
			"As a Magic action once per Long Rest, I can use it to regain one spell slot.",
		],
		calcChanges: {
			spellCalc: [
				function (type, spellcasters, ability) {
					if (type != "prepare" && spellcasters.indexOf("warlock") !== -1) return 1;
				},
				"I gain a +1 bonus to spell attack rolls and saving throw DCs of my Warlock spells.",
			],
		},
	},
	"+2 rod of the pact keeper (rare)": {
		name: "Rod of the Pact Keeper +2",
		nameTest: /^(?=.*pact.keeper)(?=.*(arcane focus|crystal|orb|rod|staff|wand))(?=.*\+2)(?!.*\+[13]).*$/i,
		rarity: "Rare",
		description: [
			"While holding this arcane focus, I gain a +2 bonus to spell attack rolls and saving throw DCs of my Warlock spells.",
			"As a Magic action once per Long Rest, I can use it to regain one spell slot.",
		],
		calcChanges: {
			spellCalc: [
				function (type, spellcasters, ability) {
					if (type != "prepare" && spellcasters.indexOf("warlock") !== -1) return 2;
				},
				"I gain a +2 bonus to spell attack rolls and saving throw DCs of my Warlock spells.",
			],
		},
	},
	"+3 rod of the pact keeper (very rare)": {
		name: "Rod of the Pact Keeper +3",
		nameTest: /^(?=.*pact.keeper)(?=.*(arcane focus|crystal|orb|rod|staff|wand))(?=.*\+3)(?!.*\+[12]).*$/i,
		rarity: "Very Rare",
		description: [
			"While holding this arcane focus, I gain a +3 bonus to spell attack rolls and saving throw DCs of my Warlock spells.",
			"As a Magic action once per Long Rest, I can use it to regain one spell slot.",
		],
		calcChanges: {
			spellCalc: [
				function (type, spellcasters, ability) {
					if (type != "prepare" && spellcasters.indexOf("warlock") !== -1) return 3;
				},
				"I gain a +3 bonus to spell attack rolls and saving throw DCs of my Warlock spells.",
			],
		},
	},
};
MagicItemsList["rope of mending"] = {
	name: "Rope of Mending",
	source: [["DMG24", 302]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This 50-ft coil of rope can repair itself when cut into any number of smaller pieces. As a Magic action, I can cause all pieces of the rope that are in contact with each other and not otherwise in use to knit back together. A *Rope of Mending* is forever shortened if a section of it is lost or destroyed.",
	descriptionFull: "This 50-foot coil of rope can repair itself when cut into any number of smaller pieces. As a Magic action, you can cause all pieces of the rope that are in contact with each other and not otherwise in use to knit back together. A *Rope of Mending* is forever shortened if a section of it is lost or destroyed.",
	action: [["action", ""]],
	weight: 5,
};
MagicItemsList["ruby of the war mage"] = {
	name: "Ruby of the War Mage",
	source: [["DMG24", 302]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Relics"],
	attunement: true,
	prerequisite: "Requires Attunement by a Spellcaster",
	prereqeval: function (v) { return v.isSpellcaster; },
	description: "Etched with eldritch runes, this 1-inch-diameter ruby allows me to use a Simple or Martial weapon as a Spellcasting Focus." + (typePF ? "\n" : " ") + "I must press the ruby against the weapon for 10 minutes, after which it can't be removed unless I detach it as a Magic action, the weapon is destroyed, or my Attunement to the ruby ends.",
	descriptionFull: "Etched with eldritch runes, this 1-inch-diameter ruby allows you to use a Simple or Martial weapon as a Spellcasting Focus for your spells. For this property to work, you must attach the ruby to the weapon by pressing the ruby against it for at least 10 minutes. Thereafter, the ruby can't be removed unless you detach it as a Magic action, the weapon is destroyed, or your Attunement to the ruby ends.",
	action: [["action", " (detach)"]],
};
MagicItemsList["saddle of the cavalier"] = {
	name: "Saddle of the Cavalier",
	source: [["DMG24", 302]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	magicItemTable: ["Arcana", "Armaments"],
	description: "While in this saddle on a mount, I can't be dismounted against my will if I am conscious, and attack rolls against my mount have disadvantage.",
	descriptionFull: "While in this saddle on a mount, you can't be dismounted against your will if you're conscious, and attack rolls against the mount have disadvantage.",
	weight: 25,
};
MagicItemsList["scroll of protection"] = function (){
	var obj = {
		name: "Scroll of Protection",
		source: [["DMG24", 302]],
		type: "Scroll",
		rarity: "Rare",
		magicItemTable: ["Arcana", "Relics"],
		description: "Select one of the choices.",
		descriptionFull: [
			"Each *Scroll of Protection* works against creatures of a specific creature type chosen by the DM or determined by rolling on the following table.",
			[
				["1d100", "Creature Type"],
				["01\u201310", "Aberrations"],
				["11\u201315", "Beasts"],
				["16\u201320", "Celestials"],
				["21\u201325", "Constructs"],
				["26\u201335", "Dragons"],
				["36\u201345", "Elementals"],
				["46\u201350", "Humanoids"],
				["51\u201360", "Fey"],
				["61\u201370", "Fiends"],
				["71\u201375", "Giants"],
				["76\u201380", "Monstrosities"],
				["81\u201385", "Oozes"],
				["86\u201390", "Plants"],
				["91\u201300", "Undead"],
			],
			"Using a Magic action to read the scroll creates a 5-foot Emanation originating from you. For 5 minutes, creatures of the specified type can't enter or affect anything in the area. However, if you move in such a way that a creature of the specified type would be inside the area, the effect ends.",
			"As a Magic action, a creature within 5 feet of the Emanation can attempt to overcome it, which forces the creature to make a DC 15 Charisma saving throw. On a successful save, the creature ceases to be affected by the Emanation.",
		],
		allowDuplicates: true,
		choicesNotInMenu: true,
		action: [["action", ""]],
		choices: [],
	};
	["Aberrations", "Beasts", "Celestials", "Constructs", "Dragons", "Elementals", "Humanoids", "Fey", "Fiends", "Giants", "Monstrosities", "Oozes", "Plants", "Undead"].forEach(function (type) {
		obj.choices.push(type);
		obj[type.toLowerCase()] = {
			name: "Scroll of Protection from " + type,
			description: "As a Magic action, I can read this to create a 5-ft Emanation originating from me. For 5 minutes " + type + " can't enter or affect anything in the area. If I move in a way that would bring a barred creature inside, it ends. As a Magic action, a creature within 10 ft of me can try a DC 15 " + (typePF ? "Cha save" : "Charisma saving throw") + " to ignore the effect.",
		};
	});
	return obj;
}();
MagicItemsList["scroll of titan summoning"] = function (){
	var obj = {
		name: "Scroll of Titan Summoning",
		source: [["DMG24", 303]],
		type: "Scroll",
		rarity: "Legendary",
		magicItemTable: ["Arcana", "Relics"],
		description: "Select one of the choices.",
		descriptionFull: [
			"When you take a Magic action to read this scroll, a particular titan named in the scroll appears in an unoccupied space on the ground or in water that you can see within 1 mile of yourself. The DM picks a suitable titan or determines it randomly by rolling on the table below.",
			"The titan is Hostile toward all other creatures and disappears when it drops to 0 Hit Points. If the titan is summoned into a space that isn't large enough to contain it, the summoning fails, and the scroll is wasted.",
			[
				["1d100", "Titan"],
				["01\u201315", "Animal Lord"],
				["16\u201330", "Blob of Annihilation"],
				["31\u201345", "Colossus"],
				["46\u201360", "Elemental Cataclysm"],
				["61\u201375", "Empyrean"],
				["76\u201390", "Kraken (a kraken requires a body of water large enough to contain it, or the summoning fails and the scroll is wasted)"],
				["91\u2013100", "Tarrasque"],
			],
		],
		allowDuplicates: true,
		choicesNotInMenu: true,
		action: [["action", ""]],
		choices: [],
	};
	[
		{ titan: "Animal Lord", article: "an" },
		{ titan: "Blob of Annihilation" },
		{ titan: "Colossus" },
		{ titan: "Elemental Cataclysm", article: "an" },
		{ titan: "Empyrean", article: "an" },
		{ titan: "Kraken", groundOrWater: "in a body of water large enough for it" },
		{ titan: "Tarrasque" },
	].forEach(function (scrollType) {
		var titan = scrollType.titan;
		var article = scrollType.article ? scrollType.article : "a";
		var groundOrWater = scrollType.groundOrWater ? scrollType.groundOrWater : "on the ground or in water";
		obj.choices.push(titan);
		obj[titan.toLowerCase()] = {
			name: "Scroll of " + titan + " Summoning",
			description: "As a Magic action, I can read this scroll to have " + article + " **" + titan + "** appear in an unoccupied space " + groundOrWater + " that I can see within 1 mile. The titan is Hostile towards all other creatures and disappears at 0 HP. If I summon the titan into an area too small to contain it, the scroll fails and is wasted.",
		};
	});
	return obj;
}();
MagicItemsList["shield of expression"] = {
	name: "Shield of Expression",
	source: [["DMG24", 303]],
	type: "Shield",
	rarity: "Common",
	magicItemTable: ["Armaments", "Relics"],
	description: "The front of this shield is shaped in the likeness of a face. As a Bonus Action while bearing the shield, I can alter the the face's expression.",
	descriptionFull: "The front of this Shield is shaped in the likeness of a face. While bearing the Shield, you can take a Bonus Action to alter the face's expression.",
	weight: 6,
	shieldAdd: "Shield of Expression",
	action: [["bonus action", ""]],
};
MagicItemsList["silvered weapon"] = {
	name: "Silvered Weapon",
	nameTest: /silvered.+(weapon|\uFEFF)/i,
	source: [["DMG24", 304]],
	type: "Weapon (Any Simple or Martial)",
	rarity: "Common",
	magicItemTable: "Armaments",
	description: "An alchemical process has bonded silver to this magic weapon. When I score a Critical Hit with it against a creature that is shape-shifted, the weapon deals one additional die of damage.",
	descriptionFull: "An alchemical process has bonded silver to this magic weapon. When you score a Critical Hit with it against a creature that is shape-shifted, the weapon deals one additional die of damage.",
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Silvered", "\uFEFF"],
		itemName1stPage: ["suffix", "Silvered"],
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial;
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isSimpleOrMartial && /silvered/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					var die = fields.Damage_Die.replace(/.*?(d\d+).*/, "$1");
					if (die === fields.Damage_Die) die = " damage die";
					fields.Description += (fields.Description ? "; " : "") + "Crit vs shape-shifted +1" + die;
				}
			},
			'If I include the word "Silvered" in the name of a Simple or Martial weapon, it will be treated as the magic weapon Silvered Weapon. Critical hits against shape-shifted creatures with it deal one extra damage die.',
		],
	},
};
MagicItemsList["smoldering armor"] = {
	name: "Smoldering Armor",
	nameTest: /smoldering.+(armou?r|\u180C)/i,
	source: [["DMG24", 305]],
	type: "Armor (Any Light, Medium, or Heavy)",
	rarity: "Common",
	magicItemTable: ["Armaments", "Relics"],
	description: "Wisps of harmless, odorless smoke rise from this armor while it is worn.",
	descriptionFull: "Wisps of harmless, odorless smoke rise from this armor while it is worn.",
	chooseGear: {
		type: "armor",
		prefixOrSuffix: ["between", "Smoldering", "\u180C"],
		itemName1stPage: ["suffix", "Smoldering"],
		descriptionChange: ["replace", "armor"],
	},
};
MagicItemsList["spirit board"] = {
	name: "Spirit Board",
	source: [["DMG24", 306]],
	type: "Wondrous Item",
	rarity: "Very Rare",
	magicItemTable: "Relics",
	description: "This ornate wooden board has 3 charges and regains 1 charge daily at dawn. The board comes with a heart-shaped planchette, which must be resting on the board for its magic to function. While touching the planchette, I can cast *Augury* (1 charge) or *Commune* (3 charges). Spirits of the dead answer my questions.",
	descriptionLong: "This ornate wooden board has 3 charges and regains 1 expended charge daily at dawn. The board has the letters of the Common alphabet printed on one side, alongside the words \"Yes\" and \"No\", and symbols representing \"Weal\" and \"Woe\". The board comes with a heart-shaped planchette, which must be resting on the lettered side of the board for its magic to function. While touching the planchette, I can cast *Augury* (1 charge) or *Commune* (3 charges). Spirits of the dead guide the planchette across the board's surface, answering my questions by pointing to the letters or words on the board.",
	descriptionFull: [
		"This ornate wooden board has the letters of the Common alphabet printed on one side, alongside the words \"Yes\" and \"No\" and symbols representing \"Weal\" and \"Woe.\" The board comes with a heart-shaped, wooden planchette. This planchette must be resting on the lettered side of the board for the board's magic to function.",
		"This board has 3 charges and regains 1 expended charge daily at dawn. While touching the planchette, you can take 1 minute to cast one of the spells on the table below. The table indicates how many charges you must expend to cast the spell. As you cast the spell, you call on the spirits of the dead to help guide the planchette across the board's surface, answering your questions by pointing to the letters or words on the board.",
		[
			["Spell", "Charge Cost"],
			["*Augury*", "1"],
			["*Commune*", "3"],
		],
	],
	usages: 3,
	recovery: "Dawn",
	additional: "regains 1",
	spellFirstColTitle: "Ch",
	spellcastingBonus: [{
		name: "1 charge",
		spells: ["augury"],
		selection: ["augury"],
		firstCol: 1,
	}, {
		name: "3 charges",
		spells: ["commune"],
		selection: ["commune"],
		firstCol: 3,
	}],
};
MagicItemsList["staff of adornment"] = {
	name: "Staff of Adornment",
	source: [["DMG24", 306]],
	type: "Staff",
	rarity: "Common",
	magicItemTable: ["Arcana", "Relics"],
	description: "While holding the staff, I can place a Tiny object up to 1 pound above its tip and make the object float 1 inch above it until the object is removed or the staff leaves my possession. The staff can have up to three such floating objects. While holding the staff, I can make any of the objects slowly spin or turn in place.",
	descriptionFull: "If you place a Tiny object weighing no more than 1 pound (such as a shard of crystal, an egg, or a stone) above the tip of this staff while holding it, the object floats an inch from the staff's tip and remains there until it is removed or until the staff is no longer in your possession. The staff can have up to three such objects floating over its tip at any given time. While holding the staff, you can make one or more of the objects slowly spin or turn in place.",
	weight: 4,
};
MagicItemsList["staff of birdcalls"] = {
	name: "Staff of Birdcalls",
	source: [["DMG24", 307]],
	type: "Staff",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This staff has 10 charges and regains 1d6+4 at dawn. When its last charge is used, 5% chance it is destroyed. As a Magic action, I can use 1 charge to create a sound out to 120 ft: a finch's chirp, raven's caw, duck's quack, chicken's cluck, goose's honk, loon's call, turkey's gobble, seagull's cry, owl's hoot, or eagle's shriek.",
	descriptionFull: [
		"This wooden staff is decorated with bird carvings. It has 10 charges. While holding it, you can take a Magic action to expend 1 charge from the staff and cause it to create one of the following sounds, which can be heard out to 120 feet: a finch's chirp, a raven's caw, a duck's quack, a chicken's cluck, a goose's honk, a loon's call, a turkey's gobble, a seagull's cry, an owl's hoot, or an eagle's shriek.",
		"***Regaining Charges***. The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll 1d20. On a 1, the staff explodes in a harmless cloud of bird feathers and is lost forever.",
	],
	weight: 4,
	usages: 10,
	recovery: "Dawn",
	additional: "regains 1d6+4",
	action: [["action", ""]],
};
MagicItemsList["staff of flowers"] = {
	name: "Staff of Flowers",
	source: [["DMG24", 308]],
	type: "Staff",
	rarity: "Common",
	magicItemTable: ["Arcana", "Relics"],
	description: "This staff has 10 charges and regains 1d6+4 at dawn. As a Magic action while holding it, I can use 1 charge to cause a nonmagical flower of my choice sprout from the staff or a patch of earth or soil within 5 ft. The flower grows" + (typePF ? "/" : " or ") + "withers as normal. If I use the last charge, I roll 1d20. On a 1, the staff turns into flower petals" + (typePF ? "." : " and is lost forever."),
	descriptionFull: [
		"This wooden staff has 10 charges. While holding it, you can take a Magic action to expend 1 charge from the staff and cause a flower to sprout from a patch of earth or soil within 5 feet of yourself, or from the staff itself. Unless you choose a specific kind of flower, the staff creates a mild-scented daisy. The flower is harmless and nonmagical, and it grows or withers as a normal flower would.",
		"***Regaining Charges***. The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll 1d20. On a 1, the staff turns into flower petals and is lost forever.",
	],
	weight: 4,
	usages: 10,
	recovery: "Dawn",
	additional: "regains 1d6+4",
	action: [["action", ""]],
};
MagicItemsList["staff of the adder"] = {
	name: "Staff of the Adder",
	source: [["DMG24", 309]],
	type: "Staff",
	rarity: "Uncommon",
	magicItemTable: ["Arcana", "Relics"],
	attunement: true,
	description: "As a Bonus Action, I can animate this staff's snake head for 1 min or revert it back to inanimate with full HP. While animated, it has AC 15, 20 HP, Psychic and Poison" + (typePF ? "" : " damage") + " Immunity, and when I take the Attack action I can attack with it once " + (typePF ? "in 5 ft using Wis" : "within 5 ft using Wisdom") + " for 1d6 Piercing + 3d6 Poison damage. The staff is destroyed at 0 HP.",
	descriptionFull: [
		"As a Bonus Action, you can turn the head of this staff into that of an animate, venomous snake for 1 minute or revert the staff to its inanimate form.",
		"When you take the Attack action, you can make one of the attack rolls using the animated snake head, which has a reach of 5 feet. Apply your Proficiency Bonus and Wisdom modifier to the attack roll. On a hit, the target takes 1d6 Piercing damage and 3d6 Poison damage.",
		"The snake head can be attacked while it is animate. It has AC 15, HP 20, and Immunity to Poison and Psychic damage. If the head drops to 0 Hit Points, the staff is destroyed. As long as it's not destroyed, the staff regains all lost Hit Points when it reverts to its inanimate form.",
	],
	weight: 4,
	action: [["bonus action", " (animate/end)"]],
	weaponsAdd: { options: ["Staff of the Adder"] },
	weaponOptions: [{
		regExpSearch: /^(?=.*staff)(?=.*adder)(?=.*snake)(?=.*head).*$/i,
		name: "Staff of the Adder's Snake Head",
		source: [["DMG24", 309]],
		ability: 5,
		type: "Magic Item",
		damage: ["1d6+3d6", "", "Pierc.+Poison"],
		range: "Melee",
		weight: 4,
		description: "1d6 Piercing damage + 3d6 Poison damage; max 1 attack during Attack action",
		abilitytodamage: false,
		isNotWeapon: true,
		isAlwaysProf: true,
		selectNow: true,
	}],
};
MagicItemsList["sword of answering"] = {
	name: "Sword of Answering",
	source: [["DMG24", 313]],
	type: "Weapon (Longsword)",
	rarity: "Legendary",
	magicItemTable: "Armaments",
	attunement: true,
	description: "As a Reaction while I hold this +3 Longsword, I can make one melee attack with it against any creature in my reach that deals damage to me. I have Advantage on the attack roll, and any damage dealt with this special attack ignores any Immunity or Resistance the target has to that damage.",
	descriptionFull: "You gain a +3 bonus to attack rolls and damage rolls made with this sword. In addition, while you hold the sword, you can take a Reaction to make one melee attack with it against any creature in your reach that deals damage to you. You have Advantage on the attack roll, and any damage dealt with this special attack ignores any Immunity or Resistance the target has to that damage.",
	weight: 3,
	action: [["reaction", ""]],
	weaponOptions: [{
		baseWeapon: "longsword",
		regExpSearch: /^(?=.*sword)(?=.*answering).*$/i,
		name: "Sword of Answering",
		source: [["DMG24", 313]],
		description: "Versatile (1d10); Reaction when damaged: 1 attack (Adv, ignore Resistance/Immunity)",
		modifiers: [3, 3],
		selectNow: true,
	}],
};
MagicItemsList["sword of vengeance"] = {
	name: "Sword of Vengeance",
	nameTest: /^(?=.*(sword|\uFEFF))(?=.*vengeance).*$/i,
	source: [["DMG24", 314]],
	type: "Weapon (Glaive, Greatsword, Longsword, Rapier, Scimitar, or Shortsword)",
	rarity: "Uncommon",
	magicItemTable: "Armaments",
	attunement: true,
	cursed: true,
	description: "I gain a +1 bonus to attack rolls and damage rolls made with this magic weapon." + (typePF ? " " : "\n") + "##Curse##. I can't part with it and have Disadv" + (typePF ? "" : "antage") + " on attacks with other weapons. " + (typePF ? "If" : "Whenever") + " I take damage in combat, I must make a DC 15 Wis" + (typePF ? " save" : "dom saving throw") + " or attack the attacker until one of us drops to 0 HP or I can't reach them to attack in melee.",
	descriptionFull: [
		"You gain a +1 bonus to attack rolls and damage rolls made with this magic weapon.",
		"***Curse***. This weapon is cursed and possessed by a vengeful spirit. Becoming attuned to it extends the curse to you. As long as you remain cursed, you are unwilling to part with the weapon, keeping it on your person at all times. While attuned to this weapon, you have Disadvantage on attack rolls made with weapons other than this one.",
		"In addition, while the weapon is on your person, you must succeed on a DC 15 Wisdom saving throw whenever you take damage from another creature in combat. On a failed save, you must attack the creature that damaged you until you drop to 0 Hit Points or it does or until you can't reach the creature to make a melee attack against it.",
		"You can break the curse in the usual ways. Alternatively, casting Banishment on the weapon forces the vengeful spirit to leave it. The weapon then becomes a +1 Weapon with no other properties.",
	],
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: "prefix",
		prefixOrSuffix: ["prefix", "of Vengeance \uFEFF"],
		itemName1stPage: ["prefix", "of Vengeance"],
		descriptionChange: false,
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isMeleeWeapon || !/glaive|rapier|scimitar|sword/i.test(v.baseWeaponName);
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isMeleeWeapon && /glaive|rapier|scimitar|sword/i.test(v.baseWeaponName) && /vengeance/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description += (fields.Description ? "; " : "") + "Cursed";
				};
			},
			'If I include the word "Vengeance" in the name of a Glaive, Greatsword, Longsword, Rapier, Scimitar, or Shortsword, it will be treated as the magic weapon Sword of Vengeance. It adds +1 to hit and damage, but also bears a curse.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isMeleeWeapon && /glaive|rapier|scimitar|sword/i.test(v.baseWeaponName) && /vengeance/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				};
			}, "",
		],
	},
};
MagicItemsList["sylvan talon"] = {
	name: "Sylvan Talon",
	source: [["DMG24", 314]],
	type: "Weapon (Dagger, Rapier, Scimitar, Shortsword, Sickle, or Spear)",
	rarity: "Common",
	magicItemTable: "Armaments",
	attunement: true,
	description: [
		"While this weapon is on my person, I understand the non-\u200Awritten communication of all Fey, and they understand mine.",
		"##Secret Message##. As a Magic action once per dawn, I can use the weapon to cast *Message*.",
	],
	descriptionFull: [
		"While this weapon is on your person, you understand the non-written communication of all Fey, and they understand yours.",
		"***Secret Message***. As a Magic action, you can use the weapon to cast Message. Once this property is used, it can't be used again until the next dawn.",
	],
	languageProfs: ["Fey (non-written)"],
	spellcastingBonus: [{
		name: "Secret Message",
		spells: ["message"],
		selection: ["message"],
		firstCol: "onceday",
	}],
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: "brackets",
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isMeleeWeapon || !/dagger|rapier|scimitar|shortsword|sickle|spear/i.test(v.baseWeaponName);
		},
	},
};
MagicItemsList["talking doll"] = {
	name: "Talking Doll",
	source: [["DMG24", 315]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	attunement: true,
	description: "I can spend a Short Rest within 5 ft of this doll, telling it up to six phrases, each up to six words long, and set a condition under which the doll speaks each phrase. Whatever the condition, it must occur within 5 ft of the doll to make it speak. The doll's phrases are lost when my Attunement to the doll ends.",
	descriptionLong: "While this doll is within 5 ft of me, I can spend a Short Rest telling it to say up to six phrases, none of which can be more than six words long, and set a condition under which the doll speaks each phrase. I can also replace old phrases with new ones. Whatever the condition, it must occur within 5 ft of the doll to make it speak. For example, whenever someone picks up the doll, it might say, \"I want a piece of candy.\" The doll's phrases are lost when my Attunement to the doll ends.",
	descriptionFull: "While this doll is within 5 feet of you, you can spend a Short Rest telling it to say up to six phrases, none of which can be more than six words long, and set a condition under which the doll speaks each phrase. You can also replace old phrases with new ones. Whatever the condition, it must occur within 5 feet of the doll to make it speak. For example, whenever someone picks up the doll, it might say, \"I want a piece of candy.\" The doll's phrases are lost when your Attunement to the doll ends.",
};
MagicItemsList["tankard of sobriety"] = {
	name: "Tankard of Sobriety",
	source: [["DMG24", 315]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This tankard has a stern face sculpted into one side. I can drink ale, wine, or any other nonmagical alcoholic beverage poured into it without becoming inebriated. The tankard has no effect on magical liquids or harmful substances such as poison.",
	descriptionFull: "This tankard has a stern face sculpted into one side. You can drink ale, wine, or any other nonmagical alcoholic beverage poured into it without becoming inebriated. The tankard has no effect on magical liquids or harmful substances such as poison.",
	weight: 1,
};
MagicItemsList["tentacle rod"] = {
	name: "Tentacle Rod",
	source: [["DMG24", 316]],
	type: "Rod",
	rarity: "Rare",
	magicItemTable: ["Armaments", "Relics"],
	attunement: true,
	description: "As a Magic action, the rod's 3 tentacles attack in 15 ft, +9 to hit, 1d6 Psychic damage. A target hit by all 3 must DC 15 Dex save or be Restrained while in 15 ft, till I free it as a Bonus Action or I'm Incapacitated. On each of its turns, the Restrained takes 3d6 Psychic damage at the start and repeats the save at the end.",
	descriptionLong: "As a Magic action while holding this rod, I can direct each of its three rubbery tentacles to attack a creature I can see within 15 ft. Each tentacle makes a melee attack roll with a +9 bonus and deals 1d6 Psychic damage. If a target is hit by all three tentacles, it must make a DC 15 Dexterity saving throw or be Restrained until I'm Incapacitated, I take a Bonus Action to release it, or the target is no longer within 15 ft of me. While Restrained in this way, the target takes 3d6 Psychic damage at the start of each of its turns. At the end of each of its turns, the target repeats the save, ending the effect on itself on a success.",
	descriptionFull: "This rod ends in three rubbery tentacles. While holding the rod, you can take a Magic action to direct the tentacles to stretch outward, each one attacking a creature you can see within 15 feet of yourself. For each tentacle, make a melee attack roll with a +9 bonus. A tentacle deals 1d6 Psychic damage on a hit. If you hit the same target with all three tentacles, the target must succeed on a DC 15 Dexterity saving throw or have the Restrained condition until you have the Incapacitated condition, until you take a Bonus Action to release the target, or until the target is no longer within 15 feet of you. While Restrained in this way, the target takes 3d6 Psychic damage at the start of each of its turns. At the end of each of its turns, the target repeats the save, ending the effect on itself on a success.",
	weight: 2,
	action: [["action", " (3 attacks)"]],
	weaponOptions: [{
		regExpSearch: /^(?=.*tentacle)(?=.*rod).*$/i,
		name: "Tentacle Rod",
		source: [["DMG24", 316]],
		ability: 0,
		type: "Magic Item",
		damage: [1, 6, "psychic"],
		range: "Melee (15 ft)",
		description: "3 attacks as an action; All 3 hit same target: DC 15 Dex save or Restrained, see item",
		abilitytodamage: false,
		modifiers: [9, ""],
		weight: 2,
		isAlwaysProf: false,
		isNotWeapon: true,
		selectNow: true,
	}],
};
MagicItemsList["tome of the stilled tongue"] = {
	name: "Tome of the Stilled Tongue",
	source: [["DMG24", 317]],
	type: "Wondrous Item",
	rarity: "Legendary",
	magicItemTable: "Arcana",
	attunement: true,
	prerequisite: "Requires Attunement by a Wizard",
	prereqeval: function (v) { return !!classes.known.wizard; },
	description: "I can use this book as a Spellbook and an Arcane Focus. Once per dawn while holding it, I can take a Bonus Action to cast a spell I have written in it, without expending a spell slot or using any Verbal or Somatic components. Only I can remove the tongue pinned to the cover, doing so erases all spells within.",
	descriptionLong: "This book has a dessicated tongue pinned to the cover, the first few pages of which are filled with indecipherable scrawls. The remaining pages are blank. I can use it as a Spellbook and an Arcane Focus. Once per dawn while holding it, I can take a Bonus Action to cast a spell I have written in the tome, without expending a spell slot or using any Verbal or Somatic components. Only I can remove the tongue from the book's cover, permanently erasing all spells within. Vecna watches the user of this tome and can write cryptic messages in it which typically fade away after they are read.",
	descriptionFull: [
		"This book has a desiccated tongue pinned to its front cover. Five of these tomes exist, and it's unknown which one is the original. The tongue on the first Tome of the Stilled Tongue belonged to a treacherous former servant of the lich Vecna. The tongues pinned to the covers of the four copies came from other spellcasters who crossed Vecna. The first few pages of each tome are filled with indecipherable scrawls. The remaining pages are blank.",
		"While attuned to this item, you can use it as a Spellbook and an Arcane Focus. In addition, while holding the tome, you can take a Bonus Action to cast a spell you have written in this tome, without expending a spell slot or using any Verbal or Somatic components. Once used, this property of the tome can't be used again until the next dawn.",
		"Only you can remove the tongue from the book's cover. If you do so, all spells written in the book are permanently erased.",
		"Vecna watches anyone using this tome and can write cryptic messages in it. These messages typically fade away after they are read.",
	],
	weight: 5,
	action: [["bonus action", ""]],
	usages: 1,
	recovery: "Dawn",
};
MagicItemsList["veteran's cane"] = {
	name: "Veteran's Cane",
	source: [["DMG24", 318]],
	type: "Wondrous Item",
	rarity: "Common",
	magicItemTable: ["Armaments", "Implements"],
	description: "As a Bonus Action, I can transform this walking cane into an ordinary Longsword or change the Longsword back into a walking cane. In either case, I must be holding the item.",
	descriptionFull: "As a Bonus Action, you can transform this walking cane into an ordinary Longsword or change the Longsword back into a walking cane. In either case, you must be holding the item.",
	weight: 3,
	action: [["bonus action", ""]],
	weaponOptions: [{
		baseWeapon: "longsword",
		regExpSearch: /^(?=.*veteran)(?=.*cane).*$/i,
		name: "Veteran's Cane",
		source: [["DMG24", 318]],
		selectNow: true,
	}],
};
MagicItemsList["walloping ammunition"] = {
	name: "Walloping Ammunition",
	nameTest: /walloping.+(ammunition|ammo|\u180B)/i,
	source: [["DMG24", 318]],
	type: "Weapon (Any Ammunition)",
	rarity: "Common",
	magicItemTable: ["Armaments", "Implements"],
	description: "This magic ammunition packs a wallop. A creature hit by it must succeed on a DC 10 Strength saving throw or be knocked Prone.",
	descriptionFull: "A creature hit by this ammunition must succeed on a DC 10 Strength saving throw or have the Prone condition.",
	allowDuplicates: true,
	chooseGear: {
		type: "ammo",
		prefixOrSuffix: ["between", "Walloping", "\u180B"],
		descriptionChange: ["replace", "ammunition"],
		excludeCheck: function (inObjKey, inObj) {
			return /vials|flasks/i.test(inObj.icon);
		},
		removePluralS: true,
	},
};
MagicItemsList["wand of conducting"] = {
	name: "Wand of Conducting",
	source: [["DMG24", 319]],
	type: "Wand",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This wand has 3 charges and regains all at dawn. As a Magic action, I can expend 1 charge to create orchestral music by waving it around. The music can be heard out to 120 ft and ends when I stop waving the wand. If I use the last charge, I roll 1d20. On a 1, a sad tuba sound plays as the wand crumbles into dust.",
	descriptionFull: [
		"This wand has 3 charges. While holding it, you can take a Magic action to expend 1 charge and create orchestral music by waving it around. The music can be heard out to 120 feet and ends when you stop waving the wand.",
		"***Regaining Charges***. The wand regains all expended charges daily at dawn. If you expend the wand's last charge, roll 1d20. On a 1, a sad tuba sound plays as the wand crumbles into dust and is destroyed.",
	],
	weight: 1,
	usages: 3,
	recovery: "Dawn",
	action: [["action", ""]],
};
MagicItemsList["wand of pyrotechnics"] = {
	name: "Wand of Pyrotechnics",
	source: [["DMG24", 321]],
	type: "Wand",
	rarity: "Common",
	magicItemTable: ["Arcana", "Implements"],
	description: "This wand has 7 charges and regains 1d6+1 at dawn. As a Magic action, I can expend 1 charge to create a harmless burst of light \x26 sound at a point I can see within 120 ft. The noise travels 300 ft. The light is as bright as a torch flame but lasts only a second. If I use the last charge, I roll 1d20. On a 1, the wand is destroyed.",
	descriptionFull: [
		"This wand has 7 charges. While holding it, you can take a Magic action to expend 1 charge and create a harmless burst of multicolored light at a point you can see up to 120 feet away. The burst of light is accompanied by a crackling noise that can be heard up to 300 feet away. The light is as bright as a torch flame but lasts only a second.",
		"***Regaining Charges***. The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll 1d20. On a 1, the wand erupts in a harmless pyrotechnic display and is destroyed.",
	],
	weight: 1,
	usages: 7,
	recovery: "Dawn",
	additional: "regains 1d6+1",
	action: [["action", ""]],
};
MagicItemsList["wave"] = {
	name: "Wave",
	source: [["DMG24", 323]],
	type: "Weapon (Trident)",
	rarity: "Artifact",
	attunement: true,
	description: "This sentient +3 Trident, gives me Advantage on Initiative and allows me to breathe underwater by forming a bubble of air around my head. When I roll a 20 to hit with it, it deals +21 Necrotic damage. Once per dawn, I can cast a level 9 *Globe of Invulnerability* from it. See Notes page for other properties.",
	descriptionFull: [
		"Held in the dungeon of White Plume Mountain, *Wave* is engraved with images of waves, shells, and sea creatures.",
		"You gain a +3 bonus to attack rolls and damage rolls made with this magic weapon. When you roll a 20 on the d20 for an attack roll with this weapon, the target takes an extra 21 Necrotic damage.",
		"While holding *Wave*, you gain the following benefits:",
		" \u2022 **Combat Ready**. You have Advantage on Initiative rolls.",
		" \u2022 **Underwater Adaptation**. A bubble of air forms around your head while you are underwater, allowing you to breathe normally in that environment.",
		"***Aquatic Command***. *Wave* has 3 charges and regains 1d3 expended charges daily at dawn. While you carry it, you can expend 1 charge to cast *Dominate Beast* (save DC 20) from it on a Beast that has a Swim Speed.",
		"***Globe of Invulnerability***. While holding *Wave*, you can cast the level 9 version of *Globe of Invulnerability* from it. Once used, this property can't be used again until the next dawn.",
		"***Sentience***. *Wave* is a sentient weapon of Neutral alignment, with an Intelligence of 14, a Wisdom of 10, and a Charisma of 18. It has hearing and Darkvision out to 120 feet.",
		"The weapon communicates telepathically with its wielder and speaks Aquan.",
		"***Personality***. *Wave* zealously encourages mortals to worship sea gods and has a habit of humming sea chanteys. Conflict arises if the wielder fails to further the weapon's objectives in the world.",
		"***Destroying Wave***. *Wave* can be destroyed only on the island of Thunderforge, where it was forged. The weapon must be melted down by a storm giant or someone imbued with a storm giant's strength. Destroying *Wave* angers a god of the sea, who sends powerful agents to attack the island and punish the destroyers.",
	],
	weight: 4,
	weaponOptions: [{
		baseWeapon: "trident",
		regExpSearch: /wave/i,
		name: "Wave",
		source: [["DMG24", 323]],
		description: "Thrown, Versatile (1d10); On 20 to hit: +21 Necrotic damage",
		modifiers: [3, 3],
		selectNow: true,
	}],
	advantages: [["Initiative", true]],
	savetxt: { text: "I can breathe normally underwater" },
	extraLimitedFeatures: [{
		name: "Wave [Dominate Beast] (regains 1d3)",
		usages: 3,
		recovery: "Dawn",
	}, {
		name: "Wave [Globe of Invulnerability]",
		usages: 1,
		recovery: "Dawn",
	}],
	fixedDC: 20,
	spellFirstColTitle: "Ch",
	spellcastingBonus: [{
		name: "1 charge",
		spells: ["dominate beast"],
		selection: ["dominate beast"],
		firstCol: 1,
	}, {
		name: "1/dawn at level 9",
		spells: ["globe of invulnerability"],
		selection: ["globe of invulnerability"],
		firstCol: "onceday",
	}],
	spellChanges: {
		"dominate beast": {
			description: "1 Beast with Swim spd save or Charmed; redo on dmg; follows telepathic commands; Rea to use its Rea",
			changes: "Can only affect Beasts with a Swim speed.",
		},
		"globe of invulnerability": {
			description: "Immobile barrier surrounds me for duration; SL<9 cast outside area can't affect inside area",
			changes: "Cast at level 9.",
		},
	},
	toNotesPage: [
		{
			name: "Wave",
			useDescriptionFull: function (str) {
				return str.replace("magic weapon", "magic Trident").replace("allowing I", "allowing me");
			},
		},
		Object.assign({}, sentientItemConflictNote, {
			amendTo: "*Wave* is engraved with images",
		}),
	],
};
MagicItemsList["whelm"] = {
	name: "Whelm",
	source: [["DMG24", 324]],
	type: "Weapon (Warhammer)",
	rarity: "Artifact",
	attunement: true,
	prerequisite: "Requires Attunement by a Dwarf or a Creature Attuned to a Belt of Dwarvenkind",
	prereqeval: function (v) {
		var knownIdx = CurrentMagicItems.known.indexOf("belt of dwarvenkind");
		return /dwarf/.test(CurrentRace.known) || isMagicItemAttuned(knownIdx);
	},
	description: "This sentient +3 Warhammer has Thrown (60/180 ft). As a Magic action once per dawn, I can have creatures I choose within 60 ft make a DC 20 Con save or be Stunned for 1 min, repeating the save at the end of their turns. When thrown, it deals +1d8 Force damage and returns to my hand. See Notes page for properties.",
	descriptionFull: [
		"*Whelm* is a powerful weapon forged by dwarves and lost in the dungeon of White Plume Mountain.",
		"You gain a +3 bonus to attack rolls and damage rolls made with this magic weapon.",
		"***Hurl***. *Whelm* has Thrown with a normal range of 60 feet and a long range of 180 feet. When you hit with a ranged attack roll using *Whelm*, the target takes an extra 1d8 Force damage, or an extra 4d8 Force damage if the target is a Construct, an Elemental, or a Giant. Immediately after hitting or missing, the weapon flies back to your hand.",
		"***Shock Wave***. You can take a Magic action to strike the ground with *Whelm* and send a shock wave out from the point of impact. Each creature of your choice on the ground within 60 feet of that point must succeed on a DC 20 Constitution saving throw or have the Stunned condition for 1 minute. A creature repeats the save at the end of each of its turns, ending the effect on itself on a success. Once used, this property can't be used again until the next dawn.",
		"***Supernatural Awareness***. While you are holding the weapon, it alerts you to the location of any secret or concealed doors within 30 feet of you. In addition, you can cast *Detect Evil and Good* or *Locate Object* from the weapon. Once you cast either spell, you can't cast it from the weapon again until the next dawn.",
		"***Sentience***. *Whelm* is a sentient, Lawful Neutral weapon with an Intelligence of 15, a Wisdom of 12, and a Charisma of 15. It has hearing and Darkvision out to 120 feet.",
		"The weapon communicates telepathically with its wielder and speaks Dwarvish, Giant, and Goblin.",
		"***Personality***. *Whelm* has ties to the dwarf clan that created it, called the Dankil or the Mightyhammer clan. It longs to be returned to that clan. *Whelm*'s purpose is to protect dwarves. Conflict arises if the wielder doesn't share this goal.",
		"***Destroying Whelm***. *Whelm* can be dissolved in the acidic bile of a recently slain ancient black dragon. It can also be melted down in the forges of the Mightyhammer dwarf clan, but only by the rightful leader of that clan.",
	],
	weight: 5,
	weaponOptions: [{
		baseWeapon: "warhammer",
		regExpSearch: /whelm/i,
		name: "Whelm",
		source: [["DMG24", 324]],
		range: "Melee, 60/180 ft",
		description: "Returning, Thrown, Versatile (1d10); +1d8 Force damage when thrown (or +4d8 vs Construct/Elemental/Giant)",
		modifiers: [3, 3],
		selectNow: true,
	}],
	action: [["action", " (Shock Wave)"]],
	extraLimitedFeatures: [{
		name: "Whelm (Shock Wave)",
		usages: 1,
		recovery: "Dawn",
	}],
	vision: [["Know location of secret doors", 30]],
	spellcastingBonus: [{
		name: "Once per dawn",
		spells: ["detect evil and good", "locate object"],
		selection: ["detect evil and good", "locate object"],
		firstCol: "onceday",
		times: 2,
	}],
	toNotesPage: [
		{
			name: "Whelm",
			useDescriptionFull: function (str) {
				return str.replace("magic weapon", "magic Warhammer").replace("alerts I", "alerts me");
			},
		},
		Object.assign({}, sentientItemConflictNote, {
			amendTo: "*Whelm* is a powerful weapon",
		}),
	],
};
MagicItemsList["wraps of unarmed power"] = {
	name: "Wraps of Unarmed Power",
	source: [["DMG24", 325]],
	type: "Wondrous Item",
	magicItemTable: "Armaments",
	description: "Select one of the choices.",
	descriptionFull: "While wearing these wraps, you have a bonus to attack rolls and damage rolls made with your Unarmed Strikes. The bonus is determined by the wraps' rarity, and those strikes deal your choice of Force damage or their normal damage type: Uncommon (+1), Rare (+2), or Very Rare (+3).",
	allowDuplicates: true,
	choices: ["+1 Wraps of Unarmed Power (Uncommon)", "+2 Wraps of Unarmed Power (Rare)", "+3 Wraps of Unarmed Power (Very Rare)"],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.baseWeaponName === "unarmed strike" && DamageTypes[fields.Damage_Type.toLowerCase()] && !/force/i.test(fields.Damage_Type)) {
					var shortOldType = fields.Damage_Type.replace(/(tic|(eon)?ing)$/i, ".").capitalize();
					fields.Damage_Type = shortOldType + "/Force";
				};
			},
			"",
			700,
		],
	},
	weaponsAdd: { select: ["Unarmed Strike"] },
	"+1 wraps of unarmed power (uncommon)": {
		name: "Wraps of Unarmed Power +1",
		nameTest: "+1 Wraps of Unarmed Power",
		rarity: "Uncommon",
		description: "While wearing these wraps, I gain a +1 bonus to the attack and damage rolls of my Unarmed Strikes and can have them deal Force damage instead of their normal damage.",
		calcChanges: {
			atkCalc: [
				function (fields, v, output) {
					if (v.baseWeaponName === "unarmed strike") {
						output.magic += 1;
					};
				},
				"My Unarmed Strikes gain a +1 bonus to hit and damage and I can choose to have them deal Force damage or their normal damage.",
			],
		},
	},
	"+2 wraps of unarmed power (rare)": {
		name: "Wraps of Unarmed Power +2",
		nameTest: "+2 Wraps of Unarmed Power",
		rarity: "Rare",
		description: "While wearing these wraps, I gain a +2 bonus to the attack and damage rolls of my Unarmed Strikes and can have them deal Force damage instead of their normal damage.",
		calcChanges: {
			atkCalc: [
				function (fields, v, output) {
					if (v.baseWeaponName === "unarmed strike") {
						output.magic += 2;
					};
				},
				"My Unarmed Strikes gain a +2 bonus to hit and damage and I can choose to have them deal Force damage or their normal damage.",
			],
		},
	},
	"+3 wraps of unarmed power (very rare)": {
		name: "Wraps of Unarmed Power +3",
		nameTest: "+3 Wraps of Unarmed Power",
		rarity: "Very Rare",
		description: "While wearing these wraps, I gain a +3 bonus to the attack and damage rolls of my Unarmed Strikes and can have them deal Force damage instead of their normal damage.",
		calcChanges: {
			atkCalc: [
				function (fields, v, output) {
					if (v.baseWeaponName === "unarmed strike") {
						output.magic += 3;
					};
				},
				"My Unarmed Strikes gain a +3 bonus to hit and damage and I can choose to have them deal Force damage or their normal damage.",
			],
		},
	},
};

// Firearms (weapons and ammunition) [excluded by default]
var DMG24_Reload = "***Reload***. I can make a limited number of shots with a Reload weapon. I must then reload the weapon as an action or a Bonus Action.";
WeaponsList["automatic rifle"] = {
	regExpSearch: /^(?=.*automatic)(?=.*rifle).*$/i,
	name: "Automatic rifle",
	nameAlt: ["Rifle, Automatic"],
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [2, 8, "piercing"],
	range: "80/240 ft",
	weight: 8,
	description: "Ammunition, Burst Fire, Reload (30 shots), Two-Handed",
	ammo: "firearm bullet",
	mastery: "slow",
	defaultExcluded: true,
	tooltip: [
		"***Burst Fire***. As an action, I can expend 10 pieces of a Burst Fire weapon's ammunition to spray shots in a 10-ft Cube within the weapon's normal range. Each creature in that area must succeed on a DC 15 Dexterity saving throw or take damage. I roll the weapon's damage once, and apply it to each creature that failed the save.",
		DMG24_Reload,
	],
};
WeaponsList["hunting rifle"] = {
	regExpSearch: /^((?=.*hunting)(?=.*rifle)|(?!.*(automatic|laser|antimatter))(?=.*\brifles?\b)).*$/i,
	name: "Hunting rifle",
	nameAlt: ["Rifle, Hunting"],
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [2, 10, "piercing"],
	range: "80/240 ft",
	weight: 8,
	description: "Ammunition, Reload (5 shots), Two-Handed",
	ammo: "firearm bullet",
	mastery: "slow",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
WeaponsList["revolver"] = {
	regExpSearch: /revolver/i,
	name: "Revolver",
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [2, 8, "piercing"],
	range: "40/120 ft",
	weight: 3,
	description: "Ammunition, Reload (6 shots)",
	ammo: "firearm bullet",
	mastery: "sap",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
WeaponsList["semiautomatic pistol"] = {
	regExpSearch: /^(?=.*semiautomatic)(?=.*\bpistols?\b).*$/i,
	name: "Semiautomatic Pistol",
	nameAlt: ["Pistol, Semiautomatic"],
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [2, 6, "piercing"],
	range: "50/150 ft",
	weight: 3,
	description: "Ammunition, Reload (15 shots)",
	ammo: "firearm bullet",
	mastery: "vex",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
WeaponsList["shotgun"] = {
	regExpSearch: /shotgun/i,
	name: "Shotgun",
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [2, 8, "piercing"],
	range: "30/90 ft",
	weight: 7,
	description: "Ammunition, Reload (2 shots), Two-Handed",
	ammo: "firearm bullet",
	mastery: "push",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
WeaponsList["antimatter rifle"] = {
	regExpSearch: /^(?=.*antimatter)(?=.*rifle).*$/i,
	name: "Antimatter rifle",
	nameAlt: ["Rifle, Antimatter"],
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [6, 8, "necrotic"],
	range: "120/360 ft",
	weight: 10,
	description: "Ammunition, Reload (2 shots), Two-Handed",
	ammo: "energy cell",
	mastery: "sap",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
WeaponsList["laser pistol"] = {
	regExpSearch: /^(?=.*laser)(?=.*pistol).*$/i,
	name: "Laser pistol",
	nameAlt: ["Pistol, Laser"],
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [3, 6, "radiant"],
	range: "40/120 ft",
	weight: 2,
	description: "Ammunition, Reload (50 shots), Two-Handed",
	ammo: "energy cell",
	mastery: "vex",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
WeaponsList["laser rifle"] = {
	regExpSearch: /^(?=.*laser)(?=.*rifle).*$/i,
	name: "Laser rifle",
	nameAlt: ["Rifle, Laser"],
	source: [["DMG24", 73]],
	list: "firearm",
	ability: 2,
	type: "Martial",
	damage: [3, 8, "radiant"],
	range: "100/300 ft",
	weight: 7,
	description: "Ammunition, Reload (30 shots), Two-Handed",
	ammo: "energy cell",
	mastery: "slow",
	defaultExcluded: true,
	tooltip: DMG24_Reload,
};
AmmoList["energy cell"] = {
	name: "Energy Cell",
	source: [["DMG24", 72]],
	weight: 0, // An energy cell weighs 0.5 lb, but this is weight per charge
	icon: "Bullets",
	invName: "Energy Cell",
	defaultExcluded: true,
};

// Explosives [excluded by default]
// Explosives - Bomb
WeaponsList["bomb"] = {
	regExpSearch: /bomb/i,
	name: "Bomb",
	infoname: "Bomb [100 gp]",
	source: [["DMG24", 72]],
	list: "explosive",
	ability: 0,
	type: "Explosive",
	damage: [3, 6, "fire"],
	range: "60 ft",
	weight: 1,
	description: "All within 5-ft radius Sphere, Dex save for half damage",
	abilitytodamage: false,
	modifiers: [4, ""],
	dc: true,
	ammo: "bomb",
	isNotWeapon: true,
	isAlwaysProf: false,
	tooltip: "As an action, I can light a Bomb and throw it at a point up to 60 ft away, where it explodes. Each creature in a 5-ft radius Sphere centered on that point makes a DC 12 Dexterity saving throw, taking 3d6 Fire damage on a failed save or half as much damage on a successful one.",
	defaultExcluded: true,
};
AmmoList["bomb"] = {
	name: "Bomb",
	source: [["DMG24", 72]],
	weight: 1,
	icon: "Flasks",
	defaultExcluded: true,
};
MagicItemsList["bomb"] = {
	name: "Bomb",
	source: [["DMG24", 72]],
	type: "Explosive",
	rarity: "100 GP",
	defaultExcluded: true,
	description: "As an action, I can light a Bomb and throw it at a point up to 60 ft away, where it explodes. Each creature in a 5-ft radius Sphere centered on that point makes a DC 12 Dexterity saving throw, taking 3d6 Fire damage on a failed save or half as much damage on a successful one.",
	descriptionFull: "As an action, you can light a Bomb and throw it at a point up to 60 feet away, where it explodes. Each creature in a 5-foot-radius Sphere centered on that point makes a DC 12 Dexterity saving throw, taking 3d6 Fire damage on a failed save or half as much damage on a successful one.",
	action: [["action", "Throw Explosive"]],
	weaponsAdd: { select: ["Bomb"] },
	eval: function () { // make sure the weapon and ammo are not excluded
		if (CurrentSources.weapExcl.eject("bomb") !== -1) SetWeaponsdropdown();
		if (CurrentSources.ammoExcl.eject("bomb") !== -1) SetAmmosdropdown();
	},
};
// Explosives - Dynamite Stick
WeaponsList["dynamite stick"] = {
	regExpSearch: /^(?=.*dynamite)(?=.*stick).*$/i,
	name: "Dynamite stick",
	source: [["DMG24", 72]],
	list: "explosive",
	ability: 0,
	type: "Explosive",
	damage: [3, 6, "force"],
	range: "60 ft",
	weight: 1,
	description: "All within 5-ft radius Sphere, Dex save halves; +1d6 damage \x26 +5 ft radius per extra stick used (max 10d6/20 ft)",
	abilitytodamage: false,
	modifiers: [4, ""],
	dc: true,
	ammo: "dynamite stick",
	isNotWeapon: true,
	isAlwaysProf: false,
	defaultExcluded: true,
	tooltip: [
		"An an action, I can light a Dynamite Stick and throw it at a point up to 60 ft away, where it explodes. Each creature in a 5-ft radius Sphere centered on that point makes a DC 12 Dexterity saving throw, taking 3d6 Force damage on a failed save or half as much damage on a successful one.",
		"It takes 1 minute to bind two or more Dynamite Sticks together so they explode at the same time. Each stick after the first increases the damage by 1d6 (to a maximum of 10d6) and the effect's radius by 5 ft (to a maximum of 20 ft).",
		"It takes 1 minute to rig dynamite with a longer fuse so it explodes after a longer period of time, such as 1 minute or 10 minutes.",
	],
};
AmmoList["dynamite stick"] = {
	name: "Dynamite stick",
	source: [["DMG24", 72]],
	weight: 1,
	icon: "Flasks",
	defaultExcluded: true,
};
MagicItemsList["dynamite stick"] = {
	name: "Dynamite stick",
	source: [["DMG24", 72]],
	type: "Explosive",
	rarity: "Rare",
	defaultExcluded: true,
	description: "As an action, I can light a (bundle of) dynamite stick(s) and throw them at a point up to 60 ft away. All creatures within 5-ft/stick radius of that point take 2d6+1d6/stick fire damage, DC 12 Dex save for half. Maximum 10d6 damage and 20-ft radius. If I take 1 min to rig it, I can have the stick(s) explode after 1-10 minutes.",
	descriptionFull: [
		"An an action, you can light a Dynamite Stick and throw it at a point up to 60 feet away, where it explodes. Each creature in a 5-foot-radius Sphere centered on that point makes a DC 12 Dexterity saving throw, taking 3d6 Force damage on a failed save or half as much damage on a successful one.",
		"It takes 1 minute to bind two or more Dynamite Sticks together so they explode at the same time. Each stick after the first increases the damage by 1d6 (to a maximum of 10d6) and the effect's radius by 5 feet (to a maximum of 20 feet).",
		"It takes 1 minute to rig dynamite with a longer fuse so it explodes after a longer period of time, such as 1 minute or 10 minutes.",
	],
	action: [["action", "Throw Explosive"]],
	weaponsAdd: { select: ["Dynamite Stick"] },
	eval: function () { // make sure the weapon and ammo are not excluded
		if (CurrentSources.weapExcl.eject("dynamite stick") !== -1) SetWeaponsdropdown();
		if (CurrentSources.ammoExcl.eject("dynamite stick") !== -1) SetAmmosdropdown();
	},
};
// Explosives - Grenades
WeaponsList["fragmentation grenade"] = {
	regExpSearch: /^(?=.*grenade)(?=.*frag(\b|mentation)).*$/i,
	name: "Fragmentation Grenade",
	nameAlt: ["Grenade, Fragmentation"],
	source: [["DMG24", 73]],
	list: "explosive",
	ability: 0,
	type: "Explosive",
	damage: [5, 6, "piercing"],
	range: "60 ft",
	weight: 1,
	description: "All within 20-ft radius Sphere, Dex save halves; 1,000 ft range with Grenade Launcher",
	abilitytodamage: false,
	modifiers: [7, ""],
	dc: true,
	ammo: "grenade",
	isNotWeapon: true,
	isAlwaysProf: false,
	tooltip: [
		"As an action, I can either throw a grenade at a point up to 60 ft away or use a Grenade Launcher to propel the grenade to a point up to 1,000 ft away. The grenade explodes at that point, creating a particular effect in a 20-ft-radius Sphere.",
		"Each creature in the Sphere makes a DC 15 Dexterity saving throw, taking 17 (5d6) Piercing damage on a failed save or half as much damage on a successful one.",
	],
	defaultExcluded: true,
};
AmmoList["grenade"] = {
	name: "Grenade",
	source: [["DMG24", 73]],
	weight: 1,
	icon: "Flasks",
	defaultExcluded: true,
};
MagicItemsList["grenade"] = {
	name: "Grenade",
	source: [["DMG24", 73]],
	type: "Explosive",
	defaultExcluded: true,
	description: "Select one of the choices.",
	descriptionFull: [
		"As an action, you can either throw a grenade at a point up to 60 feet away or use a Grenade Launcher to propel the grenade to a point up to 1,000 feet away. The grenade explodes at that point, creating a particular effect in a 20-foot-radius Sphere.",
		"***Fragmentation Grenade***. Each creature in the Sphere makes a DC 15 Dexterity saving throw, taking 17 (5d6) Piercing damage on a failed save or half as much damage on a successful one.",
		"***Smoke Grenade***. The area of the Sphere is Heavily Obscured by smoke for 1 minute. A strong wind (such as the *Gust of Wind* spell) disperses the smoke.",
	],
	action: [["action", "Throw Explosive"]],
	choices: ["Fragmentation Grenade (Rare)", "Smoke Grenade (50 gp)"],
	"fragmentation grenade (rare)": {
		name: "Fragmentation Grenade",
		sortname: "Grenade, Fragmentation",
		rarity: "Rare",
		description: "As an action, I can throw a grenade at a point up to 60 ft away or 1,000 ft with a Grenade Launcher, where it explodes. Each creatures within a 20-ft radius Sphere of that point makes a DC 15 Dexterity saving throw, taking 5d6 Piercing damage on a failed save or half as much damage on a successful one.",
		weight: 1,
		weaponsAdd: { select: ["Fragmentation Grenade"] },
		eval: function () { // make sure the weapon and ammo are not excluded
			if (CurrentSources.weapExcl.eject("grenade, fragmentation") !== -1) SetWeaponsdropdown();
			if (CurrentSources.ammoExcl.eject("grenade") !== -1) SetAmmosdropdown();
		},
	},
	"smoke grenade (50 gp)": {
		name: "Smoke Grenade",
		sortname: "Grenade, Smoke",
		rarity: "50 GP",
		description: "As an action, I can throw a grenade at a point up to 60 ft away or 1,000 ft with a Grenade Launcher, where it explodes. A 20-ft radius Sphere centered on that point is Heavily Obscured by smoke for 1 minute. A strong wind (such as the *Gust of Wind* spell) disperses the smoke.",
		weight: 2,
	},
};
// Explosives - Gunpowder
MagicItemsList["gunpowder"] = {
	name: "Gunpowder",
	source: [["DMG24", 73]],
	type: "Explosive",
	defaultExcluded: true,
	description: "Select one of the choices.",
	descriptionFull: "Setting fire to a container full of Gunpowder causes it to explode. When a container explodes, each creature in a 10-foot-radius Sphere centered on the container makes a DC 12 Dexterity saving throw, taking 10 (3d6) Fire damage (for a powder horn) or 24 (7d6) Fire damage (for a keg) on a failed save or half as much damage on a successful one.",
	allowDuplicates: true,
	choices: ["Powder Horn (35 gp)", "Keg (250 gp)"],
	"powder horn (35 gp)": {
		name: "Gunpowder (Powder Horn)",
		rarity: "50 GP",
		description: "This water-resistant horn contains explosive powder. If set on fire, the horn explodes. Each creature in a 10 ft radius Sphere centered on the horn makes a DC 12 Dexterity saving throw, taking 3d6 Fire damage on a failed save or half as much damage on a successful one.",
		weight: 2,
	},
	"keg (250 gp)": {
		name: "Gunpowder Keg",
		rarity: "250 GP",
		description: "This small wooden keg contains explosive powder. If set on fire, the keg explodes. Each creature in a 10 ft radius Sphere centered on the keg makes a DC 12 Dexterity saving throw, taking 7d6 Fire damage on a failed save or half as much damage on a successful one.",
		weight: 20,
	},
};

// pub_20250218_MM.js
// This file adds material from the 2025 Monster Manual that isn't in the SRD v5.2.1 to MPMB's Character Record Sheet for 5.5e

// Define the source
SourceList["MM24"] = {
	name: "2025 Monster Manual",
	abbreviation: "MM'25",
	group: "Primary Sources",
	url: "https://marketplace.dndbeyond.com/core-rules/3711000",
	date: "2025/02/18",
};

// Animated for Magic Items
CreatureList["animated broom"] = {
	name: "Animated Broom",
	nameThis: "broom",
	source: [["MM24", 16]],
	size: 4,
	type: "Construct",
	alignment: "Unaligned",
	ac: 15,
	hp: 14,
	hd: [4, 6],
	speed: "5 ft, Fly 10 ft (hover)",
	scores: [10, 17, 10, 1, 5, 1],
	immunities: "Poison, Psychic; Charmed, Deafened, Exhaustion, Frightened, Paralyzed, Petrified, Poisoned",
	senses: "Blindsight 60 ft",
	passivePerception: 7,
	challengeRating: "1/4",
	proficiencyBonus: 2,
	attacksAction: 1,
	addMod: [{
		type: "skill", field: "Init", mod: "Prof",
		text: "The broom adds its Proficiency Bonus to its Initiative rolls.",
	}],
	traits: [{
		name: "Flyby",
		description: "The [THIS] doesn't provoke an Opportunity Attack when it flies out of an enemy's reach.",
	}],
	attacks: [{
		name: "Slam",
		ability: 2,
		damage: [1, 4, "bludgeoning"],
		range: "Melee (5 ft)",
	}],
};
// Pact of the Chain familiar
CreatureList["slaad tadpole"] = {
	name: "Slaad Tadpole",
	nameThis: "slaad",
	source: [["MM24", 284]],
	size: 5,
	type: "Aberration",
	companion: ["pact_of_the_chain"],
	alignment: "Chaotic Neutral",
	ac: 12,
	hp: 7,
	hd: [3, 4],
	speed: "30 ft, Burrow 10 ft",
	scores: [7, 15, 10, 3, 5, 3],
	skills: {
		"stealth": 4,
	},
	resistances: "Acid, Cold, Fire, Lightning, Thunder",
	senses: "Darkvision 60 ft",
	passivePerception: 7,
	languages: "Understands Slaad but can't speak",
	challengeRating: "1/8",
	proficiencyBonus: 2,
	attacksAction: 1,
	traits: [{
		name: "Magic Resistance",
		description: "The [THIS] has Advantage on saving throws against spells and other magical effects.",
	}],
	attacks: [{
		name: "Bite",
		ability: 2,
		damage: [1, 6, "piercing"],
		range: "Melee (5 ft)",
	}],
};
// Undead
CreatureList["crawling claw"] = {
	name: "Crawling Claw",
	source: [["MM24", 83]],
	size: 5,
	type: "Undead",
	alignment: "Neutral Evil",
	ac: 12,
	hp: 2,
	hd: [1, 4],
	speed: "20 ft, Climb 20 ft",
	scores: [13, 14, 11, 5, 10, 4],
	immunities: "Necrotic, Poison; Charmed, Exhaustion, Frightened, Incapacitated, Poisoned",
	senses: "Blindsight 30 ft",
	passivePerception: 10,
	languages: "Understands Common but can't speak",
	challengeRating: "0",
	proficiencyBonus: 2,
	attacksAction: 1,
	attacks: [{
		name: "Slam",
		ability: 1,
		damage: [1, "", "necrotic"],
		range: "Melee (5 ft)",
	}],
};
// Beast
CreatureList["giant squid"] = {
	name: "Giant Squid",
	source: [["MM24", 360]],
	size: 1,
	type: "Beast",
	alignment: "Unaligned",
	ac: 12,
	hp: 120,
	hd: [16, 12],
	speed: "5 ft, Swim 80 ft",
	scores: [23, 14, 12, 5, 11, 4],
	saves: [9, 5, "", "", "", ""],
	skills: {
		"perception": 6,
	},
	senses: "Darkvision 120 ft",
	passivePerception: 16,
	challengeRating: "6",
	proficiencyBonus: 3,
	attacksAction: 2,
	features: [{
		name: "Water Breathing",
		description: "The [THIS] can breathe only underwater.",
	}],
	actions: [{
		name: "Multiattack",
		description: "As an Attack action, the [THIS] can make one Bite and one Tentacle attack.",
	}, {
		name: "Ink Cloud (1/Day)",
		description: "As a Reaction when the [THIS] takes damage while underwater, it can release ink that fills a 15-ft Cube centered on itself, and it moves up to its Swim Speed. The Cube is Heavily Obscured for 1 minute or until a strong current or similar effect disperses the ink.",
		wildshapeShow: "As a Reaction after taking damage underwater, can release a 15-ft Cube of ink on itself and move up to Swim Speed. The area is Heavily Obscured for 1 minute or until dispersed by a strong current.",
	}, {
		name: "Tentacle",
		description: "If the target is a Huge or smaller creature, it has the Grappled condition (escape DC 16) from one of two tentacles, and the [THIS] can pull the target up to 10 ft straight toward itself.",
		wildshapeShow: false,
	}],
	attacks: [{
		name: "Bite",
		ability: 1,
		damage: [4, 10, "piercing"],
		range: "Melee (5 ft)",
	}, {
		name: "Tentacle",
		ability: 1,
		damage: [3, 8, "bludgeoning"],
		range: "Melee (15 ft)",
		description: "\u2264Huge is Grappled (escape DC 16) \x26 pulled 10 ft closer",
	}],
};
// Exotic mounts and pets
CreatureList["peryton"] = {
	name: "Peryton",
	source: [["MM24", 360]],
	size: 3,
	type: "Monstrosity",
	alignment: "Chaotic Evil",
	ac: 13,
	hp: 33,
	hd: [6, 8],
	speed: "20 ft, Fly 60 ft",
	scores: [16, 12, 13, 9, 12, 10],
	skills: {
		"perception": 5,
		"stealth": 3,
	},
	passivePerception: 15,
	languages: "Understands Common and Elvish, but can't speak",
	challengeRating: "2",
	proficiencyBonus: 2,
	attacksAction: 2,
	addMod: [{
		type: "skill", field: "Init", mod: "Prof",
		text: "The peryton adds its Proficiency Bonus to its Initiative rolls.",
	}],
	attacks: [{
		name: "Gore",
		ability: 1,
		damage: [1, 8, "piercing"],
		range: "Melee (5 ft)",
		description: "+2d8 damage after 30 ft move straight; 1 Talons and 1 Gore as Attack action",
	}, {
		name: "Talons",
		ability: 1,
		damage: [2, 4, "piercing"],
		range: "Melee (5 ft)",
		description: "1 Talons and 1 Gore as Attack action; Target at 0 HP dies",
	}],
	actions: [{
		name: "Multiattack",
		description: "As an Attack action, the [THIS] can make one Gore and one Talons attack.",
	}, {
		name: "Gore",
		description: "If the [THIS] moved 30 ft or more straight toward the target immediately before the hit, it deals +2d8 Piercing damage.",
	}, {
		name: "Talons",
		description: "If the attack reduces a Humanoid target to 0 Hit Points, the [THIS] kills the target by removing its heart.",
	}],
	features: [{
		name: "Flyby",
		description: "The [THIS] doesn't provoke an Opportunity Attack when it flies out of an enemy's reach.",
	}],
};

// pub_20251111_FRHoF+FRAiF.js
// This file adds material from Forgotten Realms: Heroes of Faerûn and Forgotten Realms: Adventures in Faerûn to MPMB's Character Record Sheet for 5.5e

// Define the source, Forgotten Realms: Heroes of Faerûn
SourceList["FRHoF"] = {
	name: "Forgotten Realms: Heroes of Faer\xFBn",
	abbreviation: "FRHoF",
	abbreviationSpellsheet: "HF",
	group: "Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	url: "https://marketplace.dndbeyond.com/BB-ForgottenRealms-25/D4712000",
	date: "2025/11/11",
};

var FRHoF_functions = {
	// The `calculate` of the choices of a feat whose text uses the ability score increased by the feat:
	// fills in its abbreviation for "ABI", the DC 8 + that modifier + Prof Bonus, and that modifier after "2d6"
	abilityCalculate: function (sAbi, b2d6) {
		var sAbbr = sAbi.substring(0, 3);
		var calc = 'var abi = "' + sAbbr + '"; var mod = Number(What(abi + " Mod")); var dc = 8 + mod + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABI/g, abi).replace(/DC \\d+/, "DC " + dc)';
		if (b2d6) calc += '.replace(/2d6([+-]\\d+)?/, "2d6" + (mod > 0 ? "+" + mod : mod === 0 ? "" : mod))';
		calc += ";";
		return calc;
	},
	// Change the description array of a class feature to change to the shorter later version at another level
	changeDescriptionArray: function (newLvl, oFeature) {
		var obj = newObj(oFeature);
		var longDesc = obj.description[0];
		var shortDesc = obj.description[obj.description.length - 1];
		obj.description = levels.map(function (n) {
			return n < newLvl ? longDesc : shortDesc;
		});
		return obj;
	},
};

// Subclasses
AddSubClass("bard", "moon", {
	regExpSearch: /^(?=.*(college|bard|minstrel|troubadour|jongleur))(?=.*\bmoon\b).*$/i,
	subname: "College of the Moon",
	subnameShort: "Moon",
	source: [["FRHoF", 16]],
	features: {
		"subclassfeature3": { // includes Eventide's Splendor
			name: "Moon's Inspiration: Inspired Eclipse",
			source: [["FRHoF", 17]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = ["When I take a Bonus Action to give a Bardic Inspiration Die, I can also turn Invisible and teleport up to 30 ft to an unoccupied space I can see. This invisibility lasts until the start of my next turn or until I make an attack roll, deal damage, or cast a spell."];
				if (n >= 14) txt.push("***Shadow of the New Moon***. The creature that got the die can also turn Invisible until the start of its next turn and use its Reaction to teleport up to 30 ft to a" + (typePF ? "n unoccupied" : "") + " space it can see.");
				return desc(txt);
			}),
			descriptionFull: [
				"The primal and ever-changing power of the moon flows through you, granting you the following benefits.",
				"***Inspired Eclipse***. When you take a Bonus Action to give a creature a Bardic Inspiration die, you can have the Invisible condition and teleport up to 30 feet to an unoccupied space you can see as part of that Bonus Action. This invisibility lasts until the start of your next turn and ends early immediately after you make an attack roll, deal damage, or cast a spell.",
			],
		},
		"subclassfeature3.1": { // includes Eventide's Splendor
			name: "Moon's Inspiration: Lunar Vitality",
			source: [["FRHoF", 17]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = [
					"Once per turn when I restore Hit Points to a creature with a spell, I can" + (n < 14 ? "" : " roll 1d6 or") + " expend a use of Bardic Inspiration to add the die to the amount of Hit Points restored.",
					"The creature's Speed also increases by 10 ft until the end of its next turn.",
				];
				if (n >= 14) txt.push("***Vibrance of the Full Moon***. I can roll 1d6 instead of expending a Bardic Inspiration die.")
				return desc(txt);
			}),
			additional: levels.map(function (n) {
				return n < 3 ? "" : n < 14 ? "1 Bardic Inspiration" : typePF ? "1 BID or 1d6" : "1 Bardic Inspiration or 1d6";
			}),
			descriptionFull: "***Lunar Vitality***. Once per turn when you restore Hit Points to a creature with a spell, you can expend a Bardic Inspiration die and increase the amount of Hit Points restored by a number equal to a roll of the Bardic Inspiration die. The creature's Speed also increases by 10 feet until the end of its next turn.",
		},
		"subclassfeature3.2": function () {
			var obj = {
				name: "Primal Lore",
				source: [["FRHoF", 17]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc('I learn Druidic, proficiency in Animal Handling, Insight, Medicine, Nature, Perception, or Survival (use "Choose Feature" button to select), and a Druid cantrip that counts as a Bard spell. I can replace the cantrip with another Druid cantrip whenever I gain a Bard level.'),
				descriptionFull: [
					"You learn Druidic and one cantrip from the Druid spell list. It counts as a Bard spell for you but doesn't count against the number of cantrips you know. Whenever you gain a Bard level, you can replace this cantrip with another cantrip of your choice from the Druid spell list.",
					"Additionally, choose one of the following skills: Animal Handling, Insight, Medicine, Nature, Perception, or Survival. You have proficiency in that skill.",
				],
				languageProfs: ["Druidic"],
				spellcastingBonus: [{
					name: "Primal Lore",
					"class": "druid",
					level: [0, 0],
				}],
				choices: ["Animal Handling", "Insight", "Medicine", "Nature", "Perception", "Survival"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Primal Lore: " + choice,
					description: desc("I learn Druidic, proficiency in " + choice + ", and a Druid cantrip that counts as a Bard spell. I can replace the cantrip with another Druid cantrip whenever I gain a Bard level."),
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature6": {
			name: "Blessing of Moonlight",
			source: [["FRHoF", 17]],
			minlevel: 6,
			description: desc("I always have *Moonbeam* prepared. Once per Long Rest when I cast it, I can make myself glow. While glowing, I shed 5 ft Dim Light and whenever a creature fails its save against that *Moonbeam*, another creature of my choice I can see within 60 ft regains 2d4 HP."),
			descriptionFull: [
				"You always have the *Moonbeam* spell prepared.",
				"When you cast *Moonbeam*, you can modify the spell so that you glow faintly while the spell is active. While glowing, you shed Dim Light out to 5 feet, and whenever a creature fails its saving throw against the effects of this *Moonbeam*, another creature of your choice that you can see within 60 feet of yourself regains 2d4 Hit Points.",
				"Once you use this feature to modify a casting of *Moonbeam*, you can't use it again until you finish a Long Rest.",
			],
			usages: 1,
			recovery: "Long Rest",
			spellcastingBonus: [{
				name: "Blessing of Moonlight",
				spells: ["moonbeam"],
				selection: ["moonbeam"],
				firstCol: "markedbox",
			}],
		},
		"subclassfeature14": {
			name: "Eventide's Splendor",
			source: [["FRHoF", 17]],
			minlevel: 14,
			description: " [improves Moon's Inspiration]",
			descriptionFull: [
				"You become suffused with the might of the moon, improving your Moon's Inspiration in the following ways.",
				"***Shadow of the New Moon***. When you use Inspired Eclipse, the creature who received the Bardic Inspiration die can also have the Invisible condition and immediately take a Reaction to teleport up to 30 feet to an unoccupied space it can see. The creature remains Invisible until the start of its next turn.",
				"***Vibrance of the Full Moon***. When you use Lunar Vitality, you can roll 1d6 and use the number rolled in place of expending a Bardic Inspiration die.",
			],
		},
	},
}, true);
AddSubClass("cleric", "knowledge", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte|domain))(?=.*knowledge).*$/i,
	subname: "Knowledge Domain",
	subnameShort: "Knowledge",
	source: [["FRHoF", 18]],
	features: {
		"subclassfeature3": {
			name: "Blessings of Knowledge",
			source: [["FRHoF", 18]],
			minlevel: 3,
			description: desc("I gain proficiency with one type of Artisan's Tools and in two of these skills: Arcana, History, Nature, or Religion. I have Expertise in those two skills."),
			descriptionFull: "You gain proficiency with one type of Artisan's Tools of your choice and in two of the following skills of your choice: Arcana, History, Nature, or Religion. You have Expertise in those two skills.",
			toolProfs: [["Artisan's Tools", 1]],
			spellcastingExtra: ["command", "comprehend languages", "detect magic", "detect thoughts", "identify", "mind spike", "dispel magic", "nondetection", "tongues", "arcane eye", "banishment", "confusion", "legend lore", "scrying", "synaptic static"],
			extraname: "Blessing of Knowledge",
			extraTimes: 2,
			extrachoices: ["Arcana Proficiency and Expertise", "History Proficiency and Expertise", "Nature Proficiency and Expertise", "Religion Proficiency and Expertise"],
			"arcana proficiency and expertise": {
				name: "Arcana Proficiency and Expertise",
				skills: [["Arcana", "full"]],
			},
			"history proficiency and expertise": {
				name: "History Proficiency and Expertise",
				skills: [["History", "full"]],
			},
			"nature proficiency and expertise": {
				name: "Nature Proficiency and Expertise",
				skills: [["Nature", "full"]],
			},
			"religion proficiency and expertise": {
				name: "Religion Proficiency and Expertise",
				skills: [["Religion", "full"]],
			},
		},
		/* Not needed, as its spells are added with spellcastingExtra to Blessings of Knowledge
		"subclassfeature3.1": {
			name: "Knowledge Domain Spells",
			source: [["FRHoF", 18]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Cleric level specified in the Knowledge Domain Spells table, you thereafter always have the listed spells prepared.",
				[
					["Cleric Level", "Spells"],
					["3", "*Command*, *Comprehend Languages*\xB9, *Detect Magic*\xB9, *Detect Thoughts*\xB9, *Identify*\xB9, *Mind Spike*\xB9"],
					["5", "*Dispel Magic*, *Nondetection*, *Tongues*\xB9"],
					["7", "*Arcane Eye*\xB9, *Banishment*, *Confusion*"],
					["9", "*Legend Lore*\xB9, *Scrying*\xB9, *Synaptic Static*"],
				],
				"\xB9 Spell of the Divination school",
			],
		},
		*/
		"subclassfeature3.2": {
			name: "Mind Magic",
			source: [["FRHoF", 18]],
			minlevel: 3,
			description: desc("As a Magic action, I can expend 1 Channel Divinity to cast one of my prepared Divination domain spells without expending a spell slot or needing Material components."),
			descriptionFull: "As a Magic action, you can expend one use of your Channel Divinity to manifest your magical knowledge. Choose one spell from the Divination school on the Knowledge Domain Spells table that you have prepared. As part of that action, you cast that spell without expending a spell slot or needing Material components.",
			additional: "1 Channel Divinity",
			action: [["action", " (Channel Divinity)"]],
			spellcastingBonus: [{
				name: "Mind Magic",
				spells: ["comprehend languages", "detect magic", "detect thoughts", "identify", "mind spike"],
				selection: ["comprehend languages", "detect magic", "detect thoughts", "identify", "mind spike"],
				times: 5,
				firstCol: "CD",
			}, {
				name: "Mind Magic (level 5)",
				spells: ["tongues"],
				selection: ["tongues"],
				times: [0, 0, 0, 0, 1],
				firstCol: "CD",
			}, {
				name: "Mind Magic (level 7)",
				spells: ["arcane eye"],
				selection: ["arcane eye"],
				times: [0, 0, 0, 0, 0, 0, 1],
				firstCol: "CD",
			}, {
				name: "Mind Magic (level 9)",
				spells: ["legend lore", "scrying"],
				selection: ["legend lore", "scrying"],
				times: [0, 0, 0, 0, 0, 0, 0, 0, 2],
				firstCol: "CD",
			}],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (isBonusSpell && spName === "cleric" && spellObj.school === "Div" && spellObj.firstCol === "CD" && CurrentSpells.cleric && CurrentSpells.cleric.extra && CurrentSpells.cleric.extra.indexOf(spellKey) !== -1) {
							spellObj.description = "1 Channel Divinity to cast";
							if (spellObj.time !== "Act") {
								spellObj.description += " as Magic action";
								spellObj.time = "Act";
								spellObj.timeFull = "";
							};
							spellObj.description += " without spell slot";
							if (spellObj.components.indexOf("M") !== -1) {
								spellObj.description += " or material components";
								spellObj.compMaterial = "";
								spellObj.components = spellObj.components.replace(/,?M[\u0192\u2020]?/, "").replace(/^,/, "");
							}
							spellObj.ritual = false;
							return true;
						}
					},
					"I can expend 1 Channel Divinity to cast a spell from my Knowledge Domain Spells table as a Magic action without expending a spell slot or needing Material components.",
				],
			},
			spellChanges: {
				"detect thoughts": { // So its dependencies aren't listed twice right after each other
					dependencies: false,
					affectsDuplicates: "firstonly",
				},
			},
		},
		"subclassfeature6": {
			name: "Unfettered Mind",
			source: [["FRHoF", 18]],
			minlevel: 6,
			description: desc("I have telepathy out to 60 ft and can contact up to my Wisdom modifier (min 1) creatures with it at once. I gain proficiency in Intelligence saves, or in another save if I already have it."),
			descriptionFull: [
				"You gain telepathy out to 60 feet. When you use this telepathy, you can simultaneously contact a number of creatures equal to your Wisdom modifier (minimum of one).",
				"Additionally, you gain proficiency in Intelligence saving throws. If you already have this proficiency, you instead gain saving throw proficiency with one ability in which you lack it.",
			],
			vision: [["Telepathy", 60]],
			saves: ["Int"],
		},
		"subclassfeature17": {
			name: "Divine Foreknowledge",
			source: [["FRHoF", 19]],
			minlevel: 17,
			description: desc([
				"As a Bonus Action, I can gain Advantage on D20 Tests for 1 hour.",
				"I can expend a level 6+ spell slot (SS 6+) to restore my use of this feature.",
			]),
			descriptionFull: "As a Bonus Action, you magically expand your mind to the future. For 1 hour, you have Advantage on D20 Tests. Once you use this feature, you can't use it again until you finish a Long Rest. You can also restore your use of this feature by expending a level 6+ spell slot (no action required).",
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 6+",
			action: [["bonus action", ""]],
		},
	},
}, true);
AddSubClass("fighter", "banneret", {
	regExpSearch: /^(((?=.*purple)(?=.*dragon)(?=.*knight))|(?=.*banneret)).*$/i,
	subname: "Banneret",
	source: [["FRHoF", 19]],
	fullname: "Banneret",
	features: {
		"subclassfeature3": function () {
			var txt = [
				"***Comprehension***. I can cast *Comprehend Languages*, but only as a Ritual, using Charisma.",
				"***Polyglot***. I learn one language. When I finish a Long Rest, I can replace it with another language I have heard, seen signed, or read in the past 24 hours.",
				'***Well Spoken***. I gain proficiency in Insight, Intimidation, Persuasion, or Performance (use "Choose Feature" button to select).',
			];
			var txtD = desc(txt);
			var obj = {
				name: "Knightly Envoy",
				source: [["FRHoF", 19]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + txtD,
				descriptionFull: [
					"You know how to conduct yourself with grace as a noble ambassador. You gain the following benefits.",
					"***Comprehension***. You can cast the *Comprehend Languages* spell but only as a Ritual. Charisma is your spellcasting ability for it.",
					"***Polyglot***. You learn one language from the language tables in the Player's Handbook or chapter 2 of this book. When you finish a Long Rest, you can replace a language learned from this benefit with another language you have heard, seen signed, or read in the past 24 hours.",
					"***Well Spoken***. You gain proficiency in one of the following skills of your choice: Insight, Intimidation, Persuasion, or Performance.",
				],
				languageProfs: [1],
				spellcastingBonus: [{
					name: "Knightly Envoy",
					spells: ["comprehend languages"],
					selection: ["comprehend languages"],
					firstCol: SpellRitualTag,
					spellcastingAbility: 6,
				}],
				spellChanges: {
					"comprehend languages": {
						time: "10 min",
						timeFull: "Only cast as a Ritual",
						changes: "Using my Knightly Envoy feature, I can cast *Comprehend Languages*, but only as a Ritual.",
					},
				},
				choices: ["Insight", "Intimidation", "Persuasion", "Performance"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Knightly Envoy: " + choice,
					description: txtD.replace(txt[2], "***Well Spoken***. I gain proficiency in " + choice + "."),
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature3.1": { // includes Team Tactics and the Bolstered Rally of Inspiring Commander
			name: "Group Recovery",
			source: [["FRHoF", 19]],
			minlevel: 3,
			description: levels.map(function (n) {
				var aura = n < 18 ? 30 : 60;
				var txt = [
					"When I use Second Wind to regain HP, I can have up to my Charisma modifier allies (min 1) within a " + aura + "-ft Emanation originating from myself each regain 1d4 + " + n + " HP (Fighter level).",
				];
				if (n >= 7) txt.push("They also have Advantage on D20 Tests until the start of my next turn.");
				return desc(txt);
			}),
			descriptionFull: "When you use your Second Wind to regain Hit Points, you can choose a number of allies within a 30-foot Emanation originating from yourself, up to a number of allies equal to your Charisma modifier (minimum of one). Each of those allies regains Hit Points equal to 1d4 plus your Fighter level. Once you use this ability, you can't use it again until you finish a Short or Long Rest.",
			additional: levels.map(function (n) {
				return n < 3 ? "" : (n < 18 ? 30 : 60) + " ft, 1d4+" + n + " HP";
			}),
			usages: 1,
			recovery: "Short Rest",
		},
		"subclassfeature7": {
			name: "Team Tactics",
			source: [["FRHoF", 19]],
			minlevel: 7,
			description: " [improves Group Recovery: Adv till SoT]",
			descriptionFull: "When you use Group Recovery, each chosen ally has Advantage on D20 Tests until the start of your next turn.",
		},
		"subclassfeature10": { // includes the Bolstered Rally of Inspiring Commander
			name: "Rallying Surge",
			source: [["FRHoF", 19]],
			minlevel: 10,
			description: levels.map(function (n) {
				var aura = n < 18 ? 30 : 60;
				return desc([
					"When I use Action Surge, up to my Charisma modifier allies (min 1) within a " + aura + "-ft Emanation originating from myself can use their Reaction to do one of the following.",
					" \u2022 ***Attack***. The ally makes one attack with a weapon or an Unarmed Strike.",
					" \u2022 ***Move***. The ally moves up to half its Speed without provoking an Opportunity Attack.",
				]);
			}),
			additional: levels.map(function (n) {
				return n < 10 ? "" : "with Action Surge, allies in " + (n < 18 ? 30 : 60) + " ft";
			}),
			descriptionFull: [
				"When you use your Action Surge, you can choose allies within a 30-foot Emanation originating from yourself, up to a number of allies equal to your Charisma modifier (minimum of one). Each of those allies can immediately take a Reaction to use one of the following options.",
				"***Attack***. The ally makes one attack with a weapon or an Unarmed Strike.",
				"***Move***. The ally moves up to half its Speed without provoking an Opportunity Attack.",
			],
		},
		"subclassfeature15": {
			name: "Shared Resilience",
			source: [["FRHoF", 20]],
			minlevel: 15,
			description: levels.map(function (n) {
				return desc("As a Reaction when an ally I" + (typePF ? " can" : "") + " see within 60 ft fails a " + (typePF ? "saving throw" : "save") + ", I can expend a use of Indomitable to have it reroll the save with a +" + n + " bonus (Fighter level). It must use the new roll.");
			}),
			descriptionFull: "When an ally you can see within 60 feet of yourself fails a saving throw, you can take a Reaction to expend a use of your Indomitable feature. The ally can immediately reroll the saving throw with a bonus equal to your Fighter level; the ally must use the new roll.",
			additional: "1 Indomitable",
			action: [["reaction", " (1 Indomitable)"]],
		},
		"subclassfeature18": {
			name: "Inspiring Commander",
			source: [["FRHoF", 20]],
			minlevel: 18,
			description: desc([
				"***Bolstered Rally***. Both Group Recovery and Rallying Surge are now a 60-ft Emanation.",
				"***Unshakable Bravery***. I have Immunity to the Charmed and Frightened conditions.",
			]),
			descriptionFull: [
				"You gain the following benefits.",
				"***Bolstered Rally***. The area of effect for both Group Recovery and Rallying Surge is now a 60-foot Emanation.",
				"***Unshakable Bravery***. You have Immunity to the Charmed and Frightened conditions.",
			],
			savetxt: { immune: ["Charmed", "Frightened"] },
		},
	},
}, true);
AddSubClass("paladin", "noble genies", {
	regExpSearch: /^(?=.*noble)(?=.*genies?).*$/i,
	subname: "Oath of the Noble Genies",
	subnameShort: "Noble Genies",
	source: [["FRHoF", 20]],
	features: {
		"subclassfeature3": {
			name: "Elemental Smite",
			source: [["FRHoF", 20]],
			minlevel: 3,
			description: desc([
				"Immediately after casting *Divine Smite*, I can " + (typePF ? "expend" : "use") + " 1 Channel Divinity to do one effect below.",
				" \u2022 ***Dao's Crush***. The target is Grappled and Restrained while Grappled (spell" + (typePF ? " save" : "") + " DC to escape).",
				" \u2022 ***Djinni's Escape***. I teleport 30 ft to an empty space I can see and until my next turn ends, I get Bludgeoning, Piercing," + (typePF ? " and" : "") + " Slashing Resistance; and Grappled, Prone," + (typePF ? " and" : "") + " Restrained Immunity.",
				" \u2022 ***Efreeti's Fury***. T" + (typePF ? "he t" : "") + "arget and another creature I see within 30 ft each take 2d4 Fire damage.",
				" \u2022 ***Marid's Surge***. The target and creatures of my choice in a 10-ft Emanation from me must make a Strength save or are pushed 15 ft straight away from me and knocked Prone.",
			]),
			descriptionFull: [
				"Immediately after you cast *Divine Smite*, you can expend one use of your Channel Divinity and invoke one of the following effects.",
				"***Dao's Crush***. Earth rises up around the target of your *Divine Smite*. The target has the Grappled condition (escape DC equal to your spell save DC). While Grappled, the target has the Restrained condition.",
				"***Djinni's Escape***. You teleport to an unoccupied space you can see within 30 feet of yourself and take on a semi-incorporeal form, which lasts until the end of your next turn. While in this form, you have Resistance to Bludgeoning, Piercing, and Slashing damage, and you have Immunity to the Grappled, Prone, and Restrained conditions.",
				"***Efreeti's Fury***. The target of your *Divine Smite* takes an extra 2d4 Fire damage, and fire jumps from the target to another creature you can see within 30 feet of yourself. The second creature also takes 2d4 Fire damage.",
				"***Marid's Surge***. The target of your *Divine Smite* and each creature of your choice in a 10-foot Emanation originating from you make a Strength saving throw against your spell save DC. On a failed save, a creature is pushed 15 feet straight away from you and has the Prone condition.",
			],
			additional: "1 Channel Divinity",
			toNotesPage: [
				{
					name: "Tenets of the Oath of the Noble Genies",
					origin: "",
					note: [
						"Paladins sworn to the Oath of the Noble Genies revere the forces of the Elemental Planes with the following tenets.",
						" \u2022 Sow the seeds of creation amid the ashes of destruction.",
						" \u2022 Lead with splendor and grace.",
						" \u2022 Respect the elements, and fear their wrath.",
					],
				},
				GenericClassFeatures["paladin's oath"].toNotesPage,
			],
			spellcastingExtra: ["chromatic orb", "elementalism", "thunderous smite", "mirror image", "phantasmal force", "fly", "gaseous form", "conjure minor elementals", "summon elemental", "banishing smite", "contact other plane"],
		},
		/* Not needed, as its spells are added with spellcastingExtra to Elemental Smite
		"subclassfeature3.1": {
			name: "Genie Spells",
			source: [["FRHoF", 21]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Paladin level specified in the Genie Spells table, you thereafter always have the listed spells prepared.",
				[
					["Paladin Level", "Spells"],
					["3", "*Chromatic Orb*, *Elementalism*, *Thunderous Smite*"],
					["5", "*Mirror Image*, *Phantasmal Force*"],
					["9", "*Fly*, *Gaseous Form*"],
					["13", "*Conjure Minor Elementals*, *Summon Elemental*"],
					["17", "*Banishing Smite*, *Contact Other Plane*"],
				],
			],
		},
		*/
		"subclassfeature3.2": function () {
			var txt = "While not wearing armor, my AC is 10 + Dexterity modifier + Charisma modifier + Shield.";
			var txtD = desc(txt);
			var obj = {
				name: "Genie's Splendor",
				source: [["FRHoF", 21]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc([
					txt,
					'I gain proficiency in Acrobatics, Intimidation, Performance, or Persuasion (use "Choose Feature" button to select).',
				]),
				descriptionFull: [
					"When you aren't wearing any armor, your base Armor Class equals 10 plus your Dexterity and Charisma modifiers. You can use a Shield and still gain this benefit.",
					"You also gain proficiency in one of the following skills of your choice: Acrobatics, Intimidation, Performance, or Persuasion.",
				],
				armorOptions: [{
					regExpSearch: /^(?=.*genie)(?=.*splendor).*$/i,
					name: "Genie's Splendor",
					source: [["FRHoF", 21]],
					ac: "10+Cha",
					affectsWildShape: true,
					selectNow: true,
				}],
				choices: ["Acrobatics", "Intimidation", "Performance", "Persuasion"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Genie's Splendor: " + choice,
					description: " [" + choice + " proficiency]" + txtD,
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature7": {
			name: "Aura of Elemental Shielding",
			source: [["FRHoF", 21]],
			minlevel: 7,
			description: levels.map(function (n) {
				if (n < 14) {
					return desc("My Aura of Protection also grants Resistance to Acid, Cold, Fire, Lightning, or Thunder damage (my choice). At the start of each of my turns, I can change the damage type.");
				} else {
					return " [change at start of my turn]" + desc("Aura of Protection also gives Acid, Cold, Fire, Lightning, or Thunder Resistance (my choice).");
				}
			}),
			descriptionFull: [
				"Choose one of the following damage types: Acid, Cold, Fire, Lightning, or Thunder. You and your allies have Resistance to that damage type while in your Aura of Protection.",
				"At the start of each of your turns, you can change the damage type affected by this feature to one of the other listed options (no action required).",
			],
		},
		// Make some Paladin base features go shorter earlier as room is already needed from level 14 onwards
		"paladin's smite": FRHoF_functions.changeDescriptionArray(18, ClassList.paladin.features["paladin's smite"]),
		"faithful steed": FRHoF_functions.changeDescriptionArray(14, ClassList.paladin.features["faithful steed"]),
		"aura of protection": FRHoF_functions.changeDescriptionArray(15, ClassList.paladin.features["aura of protection"]),
		"aura of courage": FRHoF_functions.changeDescriptionArray(15, ClassList.paladin.features["aura of courage"]),
		"restoring touch": FRHoF_functions.changeDescriptionArray(15, ClassList.paladin.features["restoring touch"]),
		"subclassfeature15": {
			name: "Elemental Rebuke",
			source: [["FRHoF", 21]],
			minlevel: 15,
			description: desc("As a Reaction when hit by an attack, I can halve the damage and deal the attacker 2d10 + Cha mod Acid, Cold, Fire, Lightning, or Thunder damage (my pick)," + (typePF ? " it can" : "") + " Dex save for half " + (typePF ? "damage." : "dmg.")),
			descriptionFull: [
				"When you are hit by an attack roll, you can take a Reaction to halve the attack's damage against yourself (round down) and force the attacker to make a Dexterity saving throw against your spell save DC. On a failed save, the attacker takes damage equal to 2d10 plus your Charisma modifier of one of the following types (your choice): Acid, Cold, Fire, Lightning, or Thunder. On a successful save, the attacker takes half as much damage.",
				"You can use this feature a number of times equal to your Charisma modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "Long Rest",
			action: [["reaction", ""]],
		},
		"subclassfeature20": {
			name: "Noble Scion",
			source: [["FRHoF", 21]],
			minlevel: 20,
			description: " [see third page]",
			descriptionFull: [
				"As a Bonus Action, you gain the benefits below for 10 minutes or until you end them (no action required). Once you use this feature, you can't use it again until you finish a Long Rest. You can also restore your use of it by expending a level 5 spell slot (no action required).",
				"***Flight***. You have a Fly Speed of 60 feet and can hover.",
				"***Minor Wish***. When you or an ally in your Aura of Protection fails a D20 Test, you can take a Reaction to make the D20 Test succeed instead.",
			],
			action: [["bonus action", " (activate)"], ["reaction", " (Minor Wish)"]],
			"noble scion rules": {
				name: "Noble Scion",
				extraname: "Noble Genies 20",
				source: [["FRHoF", 21]],
				description: desc([
					"As a Bonus Action, I can gain the following benefits for 10 minutes.",
					" \u2022 ***Flight***. I have a Fly Speed of 60 ft and can hover.",
					" \u2022 ***Minor Wish***. As a Reaction when I or an ally in my Aura of Protection fails a D20 Test, I can make the D20 Test succeed instead.",
					"I can end it for free. I can expend a level 5 spell slot (SS 5) to restore use of this feature.",
				]),
				usages: 1,
				recovery: "Long Rest",
				altResource: "SS 5",
			},
			autoSelectExtrachoices: [{ extrachoice: "noble scion rules" }],
		},
	},
}, true);
AddSubClass("ranger", "winter walker", {
	regExpSearch: /^(?=.*winter)(?=.*walker).*$/i,
	subname: "Winter Walker",
	source: [["FRHoF", 21]],
	fullname: "Winter Walker",
	features: {
		"subclassfeature3": {
			name: "Frigid Explorer",
			source: [["FRHoF", 21]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"***Polar Strikes***. My weapon attacks can deal +1d" + (n < 11 ? 4 : 6) + " Cold damage when I hit a creature, but only once per turn per creature. ***Frost Resistance***. I have Resistance to Cold damage.",
					"***Biting Cold***. My weapons, Ranger spells, and Ranger features ignore Cold damage Resistance.",
				]);
			}),
			descriptionFull: [
				"You gain the following benefits.",
				"***Biting Cold***. Damage from your weapon attacks, Ranger spells, and Ranger features ignores Resistance to Cold damage.",
				"***Frost Resistance***. You have Resistance to Cold damage.",
				"***Polar Strikes***. When you hit a creature with an attack roll using a weapon, you can deal an extra 1d4 Cold damage to the target, which can take this extra damage only once per turn. When you reach Ranger level 11, this extra damage increases to 1d6.",
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "+1d" + (n < 11 ? 4 : 6) + " Cold " + (typePF ? "dmg" : "damage") + " 1/turn per target";
			}),
			dmgres: ["Cold"],
			spellcastingExtra: ["ice knife", "hold person", "remove curse", "ice storm", "cone of cold"],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.isWeapon && classes.known.ranger) {
							var die = classes.known.ranger.level < 11 ? 4 : 6;
							fields.Description += (fields.Description ? "; " : "") + "+1d" + die + " Cold damage 1/turn per target";
						}
					},
					"When I hit a creature with an attack roll using a weapon, I can deal an extra 1d4 Cold damage to the target, which can take this extra damage only once per turn. When you reach Ranger level 11, this extra damage increases to 1d6.",
				],
			},
		},
		"subclassfeature3.1": {
			name: "Hunter's Rime",
			source: [["FRHoF", 21]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"When I cast *Hunter's Mark*, I gain 1d10+" + n + " Temporary Hit Points (Ranger level).",
					"While a creature is marked by my *Hunter's Mark*, it can't take the Disengage action.",
				]);
			}),
			descriptionFull: [
				"Ice rimes you and your prey, protecting you and slowing them. When you cast *Hunter's Mark*, you gain Temporary Hit Points equal to 1d10 plus your Ranger level.",
				"Additionally, while a creature is marked by your *Hunter's Mark*, it can't take the Disengage action.",
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "1d10+" + n + " Temp HP";
			}),
		},
		/* Not needed, as its spells are added with spellcastingExtra to Frigid Explorer
		"subclassfeature3.2": {
			name: "Winter Walker Spells",
			source: [["FRHoF", 22]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Ranger level specified in the Winter Walker Spells table, you thereafter always have the listed spells prepared.",
				[
					["Ranger Level", "Spells"],
					["3", "*Ice Knife*"],
					["5", "*Hold Person*"],
					["9", "*Remove Curse*"],
					["13", "*Ice Storm*"],
					["17", "*Cone of Cold*"],
				],
			],
		},
		*/
		"subclassfeature7": {
			name: "Fortifying Soul",
			source: [["FRHoF", 22]],
			minlevel: 7,
			description: levels.map(function (n) {
				return desc("As a Magic action, my Wisdom modifier number of creatures (min 1) I see regain 1d10+" + n + " HP (Ranger level) and have Advantage on saves to avoid or end being Frightened for 1 hour.");
			}),
			descriptionFull: [
				"Your experience surviving harrowing environments allows you to bolster your allies in addition to yourself. As a Magic action, choose a number of creatures you can see equal to your Wisdom modifier (minimum of one). Each chosen creature regains Hit Points equal to 1d10 plus your Ranger level and has Advantage on saving throws to avoid or end the Frightened condition for 1 hour.",
				"Once you use this feature, you can't use it again until you finish a Long Rest.",
			],
			additional: levels.map(function (n) {
				return n < 7 ? "" : "1d10+" + n + " HP";
			}),
			usages: 1,
			recovery: "Long Rest",
			action: [["action", ""]],
		},
		"subclassfeature11": {
			name: "Chilling Retribution",
			source: [["FRHoF", 22]],
			minlevel: 11,
			description: desc("As a Reaction when a creature hits me with an attack roll, I can have it make a Wisdom save or be Stunned until the end of my next turn. While Stunned, the creature has 0 Speed."),
			descriptionFull: [
				"When a creature hits you with an attack roll, you can take a Reaction to force the creature to make a Wisdom saving throw against your spell save DC. On a failed save, the target has the Stunned condition until the end of your next turn. While the target is Stunned, its Speed is reduced to 0 feet.",
				"You can use this feature a number of times equal to your Wisdom modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			usages: (typePF ? "Wis" : "Wisdom") + " modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
			action: [["reaction", ""]],
		},
		"subclassfeature15": {
			name: "Frozen Haunt",
			source: [["FRHoF", 22]],
			minlevel: 15,
			description: desc([
				"When I cast *Hunter's Mark*, I can adopt a ghostly form while it lasts to gain the following" + (typePF ? " effects." : "."),
				" \u2022 When I adopt this form and at the start of each of my turns, each creature of my choice in a 15-ft Emanation originating from me takes 2d4 Cold damage.",
				" \u2022 I have Immunity to Cold damage, and the Grappled, Prone, and Restrained conditions.",
				" \u2022 I can move through creatures and objects as Difficult Terrain, but if I end my turn inside one I take 1d10 Force damage. If the form ends while inside, I'm pushed to an empty space.",
				"I can expend a level 4+ spell slot (SS 4+) to restore my use of this feature.",
			]),
			descriptionFull: [
				"When you cast *Hunter's Mark*, you can adopt a ghostly, snowy form. This form lasts until the spell ends, and while you are in this form, you gain the following benefits. Once you use this feature, you can't use it again until you finish a Long Rest unless you expend a level 4+ spell slot (no action required).",
				"***Frozen Soul***. You have Immunity to Cold damage. When you first adopt this form and at the start of each of your subsequent turns, each creature of your choice in a 15-foot Emanation originating from you takes 2d4 Cold damage.",
				"***Partially Incorporeal***. You have Immunity to the Grappled, Prone, and Restrained conditions. You can move through creatures and objects as if they were Difficult Terrain, but you take 1d10 Force damage if you end your turn inside a creature or an object. If the form ends while you are inside a creature or an object, you are shunted to the nearest unoccupied space.",
			],
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 4+",
		},
	},
}, true);
AddSubClass("rogue", "scion of the three", {
	regExpSearch: /^(?=.*scion)(?=.*three).*$/i,
	subname: "Scion of the Three",
	source: [["FRHoF", 23]],
	features: {
		"subclassfeature3": { // includes Aura of Malevolence and the Cutthroat of Dread Incarnate
			name: "Bloodthirst",
			source: [["FRHoF", 23]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = [
					"As a Reaction when an enemy I can see within 30 ft takes damage and is Bloodied but not killed, I can teleport to an empty space I see within 5 ft of it and make one melee attack.",
				];
				if (n >= 13) txt.push("Creatures of my choice within 10 ft of either the space I left or my destination (my choice) take my Intelligence modifier in damage of my Dread Allegiance type, ignoring Resistance.");
				return desc(txt);
			}),
			descriptionFull: "When an enemy you can see within 30 feet of yourself takes damage and is Bloodied after taking that damage but not killed outright, you can take a Reaction and teleport to an unoccupied space you can see within 5 feet of that enemy. You can then make one melee attack. You can use this feature a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			usages: levels.map(function (n) {
				return n < 17 ? "Intelligence modifier per " : typePF ? "Int mod per " : "Int modifier per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			additional: levels.map(function (n) {
				return n < 17 ? "" :  "regain 1/SR";
			}),
			action: [["reaction", ""]],
		},
		"subclassfeature3.1": {
			name: "Dread Allegiance",
			source: [["FRHoF", 23]],
			minlevel: 3,
			description: desc([
				[
					[],
					["I choose one of the Dead Three to grant", "**God**", "**Resistance**", "**Cantrip**"],
					["me a damage Resistance and a cantrip", "Bane", "Psychic", "*Minor Illusion*"],
					["using Intelligence as spellcasting ability.", "Bhaal", "Poison", "*Blade Ward*"],
					["I can change my choice after a Long Rest.", "Myrkul", "Necrotic", "*Chill Touch*"],
				],
			]),
			descriptionFull: [
				"Choose one of the Dead Three: Bane, Bhaal, or Myrkul. You gain Resistance to one type of damage and the ability to cast a cantrip, as detailed in the table below; Intelligence is your spellcasting ability for this cantrip. When you finish a Long Rest, you can change your choice.",
				[
					["God", "Damage Resistance", "Cantrip"],
					["Bane", "Psychic", "*Minor Illusion*"],
					["Bhaal", "Poison", "*Blade Ward*"],
					["Myrkul", "Necrotic", "*Chill Touch*"],
				],
			],
			dmgres: [
				["Psychic", "Psychic (Bane)"],
				["Poison", "Poison (Bhaal)"],
				["Necrotic", "Necrotic (Myrkul)"],
			],
			spellcastingBonus: [{
				spellcastingAbility: 4,
				name: "Dread Allegiance: Bane",
				spells: ["minor illusion"],
				selection: ["minor illusion"],
				firstCol: "checkbox",
			}, {
				name: "Dread Allegiance: Bhaal",
				spells: ["blade ward"],
				selection: ["blade ward"],
				firstCol: "checkbox",
			}, {
				name: "Dread Allegiance: Myrkul",
				spells: ["chill touch"],
				selection: ["chill touch"],
				firstCol: "checkbox",
			}],
			spellChanges: {
				"minor illusion": {
					name: "Minor Illusion (Bane)",
					changes: "I gain this cantrip when I choose Bane for my Dread Allegiance feature after a Long Rest.",
				},
				"blade ward": {
					name: "Blade Ward (Bhaal)",
					changes: "I gain this cantrip when I choose Bhaal for my Dread Allegiance feature after a Long Rest.",
				},
				"chill touch": {
					name: "Chill Touch (Myrkul)",
					changes: "I gain this cantrip when I choose Myrkul for my Dread Allegiance feature after a Long Rest.",
				},
			},
		},
		"subclassfeature9": {
			name: "Strike Fear",
			source: [["FRHoF", 23]],
			minlevel: 9,
			description: " [extra Cunning Strike option]",
			descriptionFull: [
				"You gain the following Cunning Strike option.",
				"***Terrify (Cost: 1d6)***. The target must succeed on a Wisdom saving throw, or it has the Frightened condition for 1 minute. While the target is Frightened in this way, you have Advantage on attack rolls against the target.",
				"The Frightened target repeats the save at the end of each of its turns, ending the effect on itself on a success.",
			],
			"terrify cunning strike": {
				name: "Terrify",
				extraname: "Cunning Strike",
				source: [["FRHoF", 23]],
				description: desc("The target must make a Wisdom save or be Frightened for 1 minute. It can repeat the save at the end of its turns. While Frightened in this way, I have Advantage on attack rolls against it."),
				additional: "1d6 cost",
			},
			autoSelectExtrachoices: [{ extrachoice: "terrify cunning strike" }],
		},
		"subclassfeature13": {
			name: "Aura of Malevolence",
			source: [["FRHoF", 24]],
			minlevel: 13,
			description: " [improves Bloodthirst]",
			descriptionFull: "You radiate malignant power associated with one of the Dead Three. When you use Bloodthirst and teleport, each creature of your choice within 10 feet of either the space you left or your destination space (your choice) takes damage equal to your Intelligence modifier; the damage type is the same as the damage Resistance granted by your choice in the Dread Allegiance feature. Damage dealt by this feature ignores Resistance.",
		},
		"subclassfeature17": {
			name: "Dread Incarnate",
			source: [["FRHoF", 24]],
			minlevel: 17,
			description: " [improves Bloodthirst: regain 1/SR]" + desc("When I roll Sneak Attack damage, I can treat a roll of 1 or 2 on a die as a 3."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Cutthroat***. You regain one expended use of Bloodthirst when you finish a Short Rest.",
				"***Murderous Intent***. When you roll for your Sneak Attack damage, you can treat a roll of a 1 or 2 on the die as a 3.",
			],
		},
	},
}, true);
AddSubClass("sorcerer", "spellfire", {
	regExpSearch: /^(?=.*spellfire)(?=.*sorcer(y|er)).*$/i,
	subname: "Spellfire Sorcery",
	subnameShort: "Spellfire",
	source: [["FRHoF", 24]],
	fullname: "Spellfire Sorcerer",
	features: {
		"subclassfeature3": { // includes Honed Spellfire
			name: "Spellfire Burst",
			source: [["FRHoF", 24]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"Once per turn when I expend 1+ Sorcery Point as part of a Magic action or a Bonus Action on my turn, I can also unleash one of the following magical effects.",
					" \u2022 ***Bolstering Flames***. I or a creature I" + (typePF || n < 14 ? " can" : "") + " see within 30 ft gains 1d4" + (n < 14 ? "" : " + " + n) + " + Cha mod Temp HP.",
					" \u2022 ***Radiant Fire***. A creature I can see within 30 ft takes 1d" + (n < 14 ? 4 : 8) + " Fire or Radiant damage" + (typePF ? " (my choice)." : "."),
				]);
			}),
			descriptionFull: [
				"When you spend at least 1 Sorcery Point as part of the Magic action or a Bonus Action on your turn, you can unleash one of the following magical effects of your choice. You can do so only once per turn.",
				"***Bolstering Flames***. You or one creature you can see within 30 feet of yourself gains Temporary Hit Points equal to 1d4 plus your Charisma modifier.",
				"***Radiant Fire***. One creature you can see within 30 feet of yourself takes 1d4 Fire or Radiant damage (your choice).",
			],
			spellcastingExtra: ["cure wounds", "guiding bolt", "lesser restoration", "scorching ray", "aura of vitality", "dispel magic", "fire shield", "wall of fire", "greater restoration", "flame strike"],
			spellcastingExtraApplyNonconform: true,
		},
		/* Not needed, as its spells are added with spellcastingExtra to Spellfire Burst
		"subclassfeature3.1": {
			name: "Spellfire Spells",
			source: [["FRHoF", 24]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Sorcerer level specified in the Spellfire Spells table, you thereafter always have the listed spells prepared.",
				[
					["Sorcerer Level", "Spells"],
					["3", "*Cure Wounds*, *Guiding Bolt*, *Lesser Restoration*, *Scorching Ray*"],
					["5", "*Aura of Vitality*, *Dispel Magic*"],
					["7", "*Fire Shield*, *Wall of Fire*"],
					["9", "*Greater Restoration*, *Flame Strike*"],
				],
			],
		},
		*/
		"subclassfeature6": {
			name: "Absorb Spells",
			source: [["FRHoF", 25]],
			minlevel: 6,
			description: desc([
				"I always have *Counterspell* prepared.",
				"Whenever a target fails its save against a *Counterspell* I cast, I regain 1d4 Sorcery Points.",
			]),
			descriptionFull: [
				"You always have *Counterspell* prepared.",
				"Additionally, whenever a target fails the saving throw against a *Counterspell* you cast, you regain 1d4 Sorcery Points.",
			],
			spellcastingBonus: [{
				name: "Absorb Spells",
				spells: ["counterspell"],
				selection: ["counterspell"],
				firstCol: "markedbox",
			}],
		},
		"subclassfeature14": {
			name: "Honed Spellfire",
			source: [["FRHoF", 25]],
			minlevel: 14,
			description: " [improves Spellfire Burst]",
			descriptionFull: "Your Spellfire Burst improves. You add your Sorcerer level to the Temporary Hit Points gained from Bolstering Flames, and the damage of Radiant Fire increases to 1d8.",
		},
		"subclassfeature18": {
			name: "Crown of Spellfire",
			source: [["FRHoF", 25]],
			minlevel: 18,
			description: desc([
				"When I use Innate Sorcery, I can also gain these benefits while it lasts.",
				" \u2022 ***Burning Life Force***. Once per turn when I'm hit by an attack roll, I can expend and roll up to my Charisma modifier (min 1) Hit Point Dice to reduce the damage by the total.",
				" \u2022 ***Flight***. I have a 60 ft Fly Speed and can hover.",
				" \u2022 ***Spell Avoidance***. When I make a save against a spell or magical effect to take only half damage, I take none on a success and half on a failure. I can't use this while Incapacitated.",
				"I can expend 5 Sorcery Points to restore use of this feature.",
			]),
			descriptionFull: [
				"When you use Innate Sorcery, you can alter it and infuse yourself with the essence of spellfire, gaining the following benefits while this use of Innate Sorcery is active. Once you use this feature to alter Innate Sorcery, you can't use it again until you finish a Long Rest unless you spend 5 Sorcery Points (no action required) to restore your use of it.",
				"***Burning Life Force***. Once per turn when you are hit by an attack roll, you can expend a number of Hit Point Dice, up to a maximum equal to your Charisma modifier (minimum of one). Roll the expended dice, and reduce the amount of damage from that attack equal to the total rolled.",
				"***Flight***. You gain a Fly Speed of 60 feet and can hover.",
				"***Spell Avoidance***. When you're subjected to a spell or magical effect that allows you to make a saving throw to take only half damage, you instead take no damage if you succeed on the saving throw and only half damage if you fail. You can't use this benefit if you have the Incapacitated condition.",
			],
			usages: 1,
			recovery: "Long Rest",
			altResource: "5 SP",
		},
	},
}, true);
AddSubClass("wizard", "bladesinger", {
	regExpSearch: /bladesing(er|ing)/i,
	subname: "Bladesinger",
	source: [["FRHoF", 26]],
	fullname: "Bladesinger",
	attacks: [1, 1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Bladesong",
			source: [["FRHoF", 26]],
			minlevel: 3,
			description: desc([
				"As a Bonus Action while not using armor or a Shield, I can start the Bladesong for 1 " + (typePF ? "minute" : "min") + ". It ends if I'm Incapacitated, don armor or a Shield, or attack with a weapon using two hands. I can dismiss it at any time. I regain 1 use when I use Arcane Recovery. I gain the following " + (typePF ? "during." : ""),
				" \u2022 ***Agility***. I add my Intelligence modifier to my AC (min +1), my Speed increases by 10 ft,",
				"   and I have Advantage on Dexterity (Acrobatics) checks.",
				" \u2022 ***Bladework***. I can use Intelligence instead of Str or Dex for weapons I'm proficient with.",
				" \u2022 ***Focus***. I can add my Intelligence modifier to Constitution saves to maintain Concentration.",
			]),
			descriptionFull: [
				"As a Bonus Action, you invoke an elven magic called the Bladesong, provided you aren't wearing armor or using a Shield.",
				"The Bladesong lasts for 1 minute and ends early if you have the Incapacitated condition, if you don armor or a Shield, or if you use two hands to make an attack with a weapon. You can dismiss the Bladesong at any time (no action required).",
				"While the Bladesong is active, you gain the following benefits. You can invoke the Bladesong a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest. You regain one expended use when you use Arcane Recovery.",
				"***Agility***. You gain a bonus to your AC equal to your Intelligence modifier (minimum of +1), and your Speed increases by 10 feet. In addition, you have Advantage on Dexterity (Acrobatics) checks.",
				"***Bladework***. Whenever you attack with a weapon with which you have proficiency, you can use your Intelligence modifier for the attack and damage rolls instead of using Strength or Dexterity.",
				"***Focus***. When you make a Constitution saving throw to maintain Concentration, you can add your Intelligence modifier to the total.",
			],
			usages: "Intelligence modifier per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			action: [["bonus action", " (start)"]],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.isWeapon && fields.Proficiency && /blade.?song/i.test(v.WeaponTextName) && (fields.Mod === 1 || fields.Mod === 2) && Number(What("Int Mod")) > Number(What(AbilityScores.abbreviations[fields.Mod - 1] + " Mod"))) {
							fields.Mod = 4;
						}
					},
					"If I include the word \"Bladesong\" in the name of a weapon I'm proficient with, it uses Intelligence for its attack and damage rolls instead of Strength or Dexterity.",
					50,
				],
			},
		},
		"subclassfeature3.1": function () {
			var txt = "I can use a Melee weapon I'm proficient with as a Spellcasting Focus for my Wizard spells.";
			var part = (typePF ? " and" : " \x26") + " Martial Melee weapons that aren't Heavy or Two-Handed.";
			var obj = {
				name: "Training in War and Song",
				source: [["FRHoF", 27]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc([
					'I gain proficiency with Martial Melee weapons without the Heavy or Two-Handed property, and in Acrobatics, Athletics, Performance, or Persuasion (use "Choose Feature" button).',
					txt,
				]),
				descriptionFull: [
					"You gain proficiency with all Melee Martial weapons that don't have the Two-Handed or Heavy property. You can use a Melee weapon with which you have proficiency as a Spellcasting Focus for your Wizard spells.",
					"You also gain proficiency in one of the following skills of your choice: Acrobatics, Athletics, Performance, or Persuasion.",
				],
				weaponProfs: [false, false, ["Martial Melee (not Heavy or Two-Handed)"]],
				calcChanges: {
					atkAdd: [
						function (fields, v) {
							if (!fields.Proficiency && v.isMeleeWeapon && /martial/i.test(v.theWea.type) && !/\b(heavy|two-handed)\b/i.test(fields.Description)) {
								fields.Proficiency = true;
							}
						},
						"I am proficient with Martial Melee weapons that don't have the Heavy or Two-Handed property.",
						10,
					],
				},
				choices: ["Acrobatics", "Athletics", "Performance", "Persuasion"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Training in War and Song: " + choice,
					description: desc([
						"I'm proficient in " + choice + part,
						txt,
					]),
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature6": {
			name: "Extra Attack",
			source: [["FRHoF", 27]],
			minlevel: 6,
			description: desc([
				"I can attack twice when I take the Attack action on my turn.",
				"I can cast a Wizard cantrip with a casting time of an action in place of one of those attacks.",
			]),
			descriptionFull: "You can attack twice, instead of once, whenever you take the Attack action on your turn. Moreover, you can cast one of your Wizard cantrips that has a casting time of an action in place of one of those attacks.",
		},
		"subclassfeature10": {
			name: "Song of Defense",
			source: [["FRHoF", 27]],
			minlevel: 10,
			description: desc("As a Reaction when I take damage while my Bladesong is active, I can expend a spell slot to reduce the damage by an amount equal to five times the spell slot's level."),
			descriptionFull: "When you take damage while your Bladesong is active, you can take a Reaction to expend one spell slot and reduce the damage taken by an amount equal to five times the spell slot's level.",
			action: [["reaction", " (in Bladesong)"]],
		},
		"subclassfeature14": {
			name: "Song of Victory",
			source: [["FRHoF", 27]],
			minlevel: 14,
			description: desc("After I cast a spell that has a casting time of an action, I can make one attack with a weapon as a Bonus Action."),
			descriptionFull: "After you cast a spell that has a casting time of an action, you can make one attack with a weapon as a Bonus Action.",
			action: [["bonus action", " (after action spell)"]],
		},
	},
}, true);

// Backgrounds and their corresponding Background Features
BackgroundList["chondathan freebooter"] = {
	regExpSearch: /^(?=.*chondathan)(?=.*freebooter).*$/i,
	name: "Chondathan Freebooter",
	source: [["FRHoF", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Wisdom",
	skills: ["Athletics", "Sleight of Hand"],
	toolProfs: ["Weaver's Tools"],
	gold: 38,
	equipleft: [
		["Backpack, with:", "", 5],
		["Ball bearings", "", 2],
		["Basket", "", 2],
		["Bedroll", "", 7],
		["Bucket", "", 2],
		["Rations, days of", 3, 2],
		["Rope", "", 5],
		["Signal whistle", "", ""],
		["Weaver's tools", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Chondathan Freebooter",
};
BackgroundFeatureList["chondathan freebooter"] = {
	description: "Though most youths in Chondath accept their compulsory military service, I bristled at that authoritarian attempt to control my life. I forsook my nationhood and given name and worked as a freebooter on the first ship that would have me, travelling the Vilhon Reach, Though I've never sailed far from land, I " + (typePF ? "make up for it with" : "have") + " deep local connections and broad experience.",
	source: [["FRHoF", 28]],
	featsAdd: ["Skilled"],
	descriptionFull: "Though most youths in Chondath accept their four-year term of compulsory military service, you bristled at that authoritarian attempt to control your life. You forsook your nationhood, discarded your given name, and worked as a freebooter with the first ship that would have you. Since then, you've traveled the Vilhon Reach. Though you've never sailed more than a few dozen leagues from land, you make up for it with deep local connections and the breadth of your experiences.",
};
BackgroundList["dead magic dweller"] = {
	regExpSearch: /^(?=.*dead)(?=.*magic)(?=.*dweller).*$/i,
	name: "Dead Magic Dweller",
	source: [["FRHoF", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Wisdom",
	skills: ["Medicine", "Survival"],
	toolProfs: ["Leatherworker's Tools"],
	gold: 32,
	equipleft: [
		["Bedroll", "", 7],
		["Blanket", "", 3],
		["Healer's kit", "", 3],
		["Leatherworker's tools", "", 5],
		["Rations, days of", 3, 2],
		["Tinderbox", "", 1],
		["Torch", 5, 1],
		["Two-person tent", "", 20],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Greatclub", "", 10],
		["10-ft pole", "", 7],
	],
	equip1stPage: { weapons: ["Greatclub"] },
	feature: "Dead Magic Dweller",
};
BackgroundFeatureList["dead magic dweller"] = {
	description: "I made my life in the Anauroch desert as its dead magic zones are anathema to spellcasters and monsters that rely on magic. Perhaps I'm on the run from Red Wizards or I ran afoul of a djinni in Calimshan. After a long time, I'm stronger, wiser, and armed with hard-earned knowledge of desert medicine and wasteland survival.",
	source: [["FRHoF", 28]],
	featsAdd: ["Healer"],
	descriptionFull: "The dead magic zones of the Anauroch desert are anathema to spellcasters and monsters that rely on magic\u2014which is exactly why you made your life there. Perhaps you're on the run from Red Wizards, or you ran afoul of a powerful djinni in Calimshan. Whatever the case, you decided that living in Anauroch was your best option. After long months or years, you're stronger, wiser, and armed with hard-earned knowledge of desert medicine and wasteland survival.",
};
BackgroundList["dragon cultist"] = {
	regExpSearch: /^(?=.*dragon)(?=.*cultist).*$/i,
	name: "Dragon Cultist",
	source: [["FRHoF", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Intelligence",
	skills: ["Deception", "Stealth"],
	toolProfs: ["Calligrapher's Supplies"],
	gold: 30,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Glass bottle", "", 2],
		["Lamp", "", 1],
		["Manacles", "", 6],
		["Oil, flasks of", 5, 1],
		["Rope", "", 5],
	],
	equipright: [
		["Robe", "", 4],
		["Dagger", "", 1],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Dragon Cultist",
};
BackgroundFeatureList["dragon cultist"] = {
	description: "I am an initiate of the Cult of the Dragon. I discovered or was brought to a cell cult, where I exemplified the values honored by dragon cultists: duplicity, secrecy, and determination. For my oath to serve, the cult offered me the company of fellow dragon worshipers and resources to further my studies in the realms of arcana and occultism.",
	source: [["FRHoF", 29]],
	featsAdd: ["Cult of the Dragon Initiate"],
	descriptionFull: "You are an initiate of the Cult of the Dragon. You discovered or were brought to a cell cult, where you exemplified the values honored by dragon cultists: duplicity, secrecy, and determination. In exchange for your oath to serve the cult, the cult offered you the company of fellow dragon worshipers, plus access to resources that might help further your studies in the realms of arcana and occultism.",
};
BackgroundList["emerald enclave caretaker"] = {
	regExpSearch: /^(?=.*emerald)(?=.*enclave)(?=.*caretaker).*$/i,
	name: "Emerald Enclave Caretaker",
	source: [["FRHoF", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Wisdom",
	skills: ["Nature", "Survival"],
	toolProfs: ["Herbalism Kit"],
	gold: 13,
	equipleft: [
		["Bedroll", "", 7],
		["Blanket", "", 3],
		["Herbalism kit", "", 3],
		["Two-person tent", "", 20],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Shortbow", "", 2],
		["Arrows", 20, 0.05],
		["Pouch", "", 1],
	],
	equip1stPage: {
		weapons: ["Shortbow"],
		ammo: [["Arrows", 20]],
	},
	feature: "Emerald Enclave Caretaker",
};
BackgroundFeatureList["emerald enclave caretaker"] = {
	description: "As a Caretaker with the Emerald Enclave, I take care of those who care for the world. By myself or alongside fellow members, I've learned essential skills for living with the land: how to track game, forage useful herbs, and forecast the weather. I use these talents to maintain the balance between civilization and the wilds and to rid the world of unnatural creatures.",
	source: [["FRHoF", 29]],
	featsAdd: ["Emerald Enclave Fledgling"],
	descriptionFull: "As a Caretaker with the Emerald Enclave, you take care of those who care for the world. Either alongside your fellow Emerald Enclave members or by yourself, you've learned essential skills for living with the land: how to track game, where to forage for useful herbs, and even how to forecast the weather. You use these talents to maintain the balance between civilization and the wilds and to rid the world of unnatural creatures.",
};
BackgroundList["flaming fist mercenary"] = {
	regExpSearch: /^(?=.*flaming)(?=.*fist)(?=.*mercenary).*$/i,
	name: "Flaming Fist Mercenary",
	source: [["FRHoF", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Charisma",
	skills: ["Intimidation", "Perception"],
	toolProfs: ["Smith's Tools"],
	gold: 4,
	equipleft: [
		["Manacles", "", 6],
		["Portable ram", "", 35],
		["Smith's tools", "", 8],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Mace", "", 4],
	],
	equip1stPage: { weapons: ["Mace"] },
	feature: "Flaming Fist Mercenary",
};
BackgroundFeatureList["flaming fist mercenary"] = {
	description: "The chief law enforcement branch of Baldur's Gate is the Flaming Fist" + (typePF ? ", a brawny mercenary guild led by the city's grand duke" : "") + ". I once served as a Flaming Fist, where I learned to preempt trouble with my intimidating stare and, when necessary, absorb deadly blows. Flaming Fists are known as some of the toughest warriors along the Sword Coast, and I seek to maintain that reputation.",
	source: [["FRHoF", 30]],
	featsAdd: ["Tough"],
	descriptionFull: "The chief law enforcement branch of Baldur's Gate is the Flaming Fist, a brawny mercenary guild led by the city's grand duke. You once served as a Flaming Fist, where you learned how to preempt trouble with your intimidating stare and, when necessary, absorb deadly blows. Flaming Fist mercenaries, active or retired, are known as some of the toughest, most resilient warriors along the Sword Coast, and you seek to maintain that reputation.",
};
BackgroundList["genie touched"] = {
	regExpSearch: /^(?=.*genie)(?=.*touched).*$/i,
	name: "Genie Touched",
	source: [["FRHoF", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Perception", "Persuasion"],
	toolProfs: ["Glassblower's Tools"],
	gold: 2,
	equipleft: [
		["Glassblower's tools", "", 5],
		["Lamp", "", 1],
		["Oil, flasks of", 3, 1],
		["Waterskin", "", 5],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Light hammer", "", 2],
	],
	equip1stPage: { weapons: ["Light Hammer"] },
	feature: "Genie Touched",
};
BackgroundFeatureList["genie touched"] = {
	description: "Although genies no longer rule Calimshan, genie magic is still common in my homeland. Perhaps I" + (typePF ? " inadvertently" : "") + " summoned a djinni from a magic lamp, or came upon an oasis guarded by a marid. A dao might have saved me from a landslide, or I bargained with an efreeti" + (typePF ? " for fleeting wealth" : "") + ". Either way, it left me with a keen eye, a silver tongue, and more than a touch of magic.",
	source: [["FRHoF", 30]],
	featsAdd: [{ key: "magic initiate", choice: "wizard" }],
	descriptionFull: "Although genies no longer rule Calimshan, genie magic is still common in your homeland. Perhaps you inadvertently summoned a djinni from a magic lamp, or maybe you came upon an oasis guarded by a marid. A dao might have saved you from a landslide, or you bargained with an efreeti for fleeting wealth. However your fate intersected with that of a genie, the experience left you with a keen eye, a silver tongue, and more than a touch of magic.",
};
BackgroundList["harper"] = {
	regExpSearch: /harper/i,
	name: "Harper",
	source: [["FRHoF", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Charisma",
	skills: ["Performance", "Sleight of Hand"],
	toolProfs: ["Disguise Kit"],
	gold: 14,
	equipleft: [
		["Bedroll", "", 7],
		["Costume", "", 4],
		["Disguise kit", "", 3],
		["Grappling hook", "", 4],
		["Rope", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Harper",
};
BackgroundFeatureList["harper"] = {
	description: "I accepted an invitation to join the Harpers, pledging an oath to uphold the Harper code and act in service to the common good. Like all Harpers, I value teamwork but know when it's best to go it alone. Harper veterans taught me the order's secrets, magical melodies, special watchwords, and legerdemain, to surveil and undermine the forces of evil.",
	source: [["FRHoF", 31]],
	featsAdd: ["Harper Agent"],
	descriptionFull: "You accepted an invitation to join the Harpers, pledging an oath to uphold the Harper code and act in service to the common good. Like all Harpers, you understand the value of teamwork as well as when it's best to go it alone. Harper veterans have taught you the order's secrets\u2014magical melodies, special watchwords, and legerdemain\u2014and have entrusted you to use such knowledge to surveil and undermine the forces of evil.",
};
BackgroundList["ice fisher"] = {
	regExpSearch: /^(?=.*ice)(?=.*fisher).*$/i,
	name: "Ice Fisher",
	source: [["FRHoF", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Constitution",
	skills: ["Animal Handling", "Athletics"],
	toolProfs: ["Woodcarver's Tools"],
	gold: 32,
	equipleft: [
		["Basket", "", 2],
		["Block and tackle", "", 5],
		["Chain", "", 10],
		["Hunting trap", "", 25],
		["Rations, days of", 3, 2],
		["Woodcarver's tools", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["10-ft pole", "", 7],
		["Net", "", 3],
	],
	equip1stPage: { weapons: ["Net"] },
	feature: "Ice Fisher",
	// from GoS (Fisher):
	traitsOriginName: "Fisher",
	traitsSourceString: "GoS 29",
	trait: [
		"I am unmoved by the wrath of nature.",
		"My friends are my crew; we sink or float together.",
		"I need long stretches of quiet to clear my head.",
		"Rich folk don't know the satisfaction of hard work.",
		"I laugh heartily, feel deeply, and fear nothing.",
		"I work hard; nature offers no handouts.",
		"I dislike bargaining; state your price and mean it.",
		"Luck favors me, and I take risks others might not.",
	],
	ideal: [
		"**Camaraderie**. Good people make even the longest voyage bearable. (Good)",
		"**Luck**. Our luck depends on respecting its rules\u2014now throw this salt over your shoulder. (Lawful)",
		"**Daring**. The richest bounty goes to those who risk everything. (Chaotic)",
		"**Plunder**. Take all that you can and leave nothing for the scavengers. (Evil)",
		"**Balance**. Do not fish the same spot twice in a row; suppress your greed, and nature will reward you. (Neutral)",
		"**Hard Work**. No wave can move a soul hard at work. (Any)",
	],
	bond: [
		"I lost something important in the deep sea, and I intend to find it.",
		"Someone else's greed destroyed my livelihood, and I will be compensated.",
		"I will fish the many famous waters of this land.",
		"The gods saved me during a terrible storm, and I will honor their gift.",
		"My destiny awaits me at the bottom of a particular pond in the Feywild.",
		"I must repay my village's debt.",
	],
	flaw: [
		"I am judgmental, especially of those I deem homebodies or otherwise lazy.",
		"I become depressed and anxious if I'm away from the sea too long.",
		"I have lived a hard life and find it difficult to empathize with others.",
		"I am inclined to tell long-winded stories at inopportune times.",
		"I work hard, but I play harder.",
		"I am obsessed with catching an elusive aquatic beast, often to the detriment of other pursuits.",
	],
	extra: [
		"Select a Fishing Tale",
		"Lobster wrestling",
		"It dragged the boat",
		"Fins of pure gold",
		"Ghost fish",
		"Nemesis clam",
		"It swallowed the sun",
		"Dive into the abyss",
		"Love story",
	],
};
BackgroundFeatureList["ice fisher"] = {
	description: "I come from a proud line of ice fishers out of Ten-Towns in Icewind Dale. Catching knucklehead trout isn't the most glorious trade in the North, but it's an honest living. I've trained my senses for the slightest tug on the line, wrestled big trout out of ice-covered lakes, and gutted enough to feed my village many times over, toughening" + (typePF ? " my" : "") + " body and mind" + (typePF ? " for a life of adventuring" : "."),
	source: [["FRHoF", 31]],
	featsAdd: ["Alert"],
	descriptionFull: "You come from a proud line of ice fishers out of Ten-Towns in Icewind Dale. Catching knucklehead trout isn't the most glorious trade in the North, but it's an honest living. You've trained your senses for the slightest tug on the line, wrestled big trout out of ice-covered lakes, and gutted enough knucklehead trout to feed your village many times over. These experiences have toughened your body and mind for a life of adventuring.",
};
BackgroundList["knight of the gauntlet"] = {
	regExpSearch: /^(?=.*knight)(?=.*gauntlet).*$/i,
	name: "Knight of the Gauntlet",
	source: [["FRHoF", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Wisdom",
	skills: ["Athletics", "Medicine"],
	toolProfs: ["Smith's Tools"],
	gold: 9,
	equipleft: [
		["Bullseye lantern", "", 2],
		["Manacles", "", 6],
		["Oil, flasks of", 5, 1],
		["Smith's tools", "", 8],
		["Tinderbox", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Holy symbol", "", ""],
		["Spear", "", 3],
	],
	equip1stPage: { weapons: ["Spear"] },
	feature: "Knight of the Gauntlet",
};
BackgroundFeatureList["knight of the gauntlet"] = {
	description: "Not all who answer the call of a higher power are content to pore over scripture in a temple. I chose the path of the holy warrior by joining the Order of the Gauntlet, with righteous scorn for evil, unswerving camaraderie for my siblings in arms, and compassion for the survivors of war. I've sworn not to rest until " + (typePF ? "light of justice has vanquished the shadow of" : "justice vanquishes") + " chaos across Faer\xFBn.",
	source: [["FRHoF", 32]],
	featsAdd: ["Tyro of the Gauntlet"],
	descriptionFull: "Not all who answer the call of a higher power are content to pore over scripture in a stuffy temple apse. You chose the path of the holy warrior by joining the Order of the Gauntlet. As a knight of the Gauntlet, you exercise righteous scorn for the forces of evil, unswerving camaraderie for your siblings in arms, and heartfelt compassion for the survivors of war. With weapon and holy symbol in hand, you've sworn not to rest until the light of justice has vanquished the shadow of chaos across Faer\xFBn.",
};
BackgroundList["lords' alliance vassal"] = {
	regExpSearch: /^(?=.*lords)(?=.*alliance)(?=.*vassal).*$/i,
	name: "Lords' Alliance Vassal",
	source: [["FRHoF", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Charisma",
	skills: ["Insight", "Persuasion"],
	toolProfs: ["Calligrapher's Supplies"],
	gold: 13,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Ink", "", ""],
		["Ink pen", 5, ""],
		["Parchment, sheets of", 9, ""],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Javelin", 2, 2],
	],
	equip1stPage: { weapons: ["Javelin"] },
	feature: "Lords' Alliance Vassal",
};
BackgroundFeatureList["lords' alliance vassal"] = {
	description: "I've pledged my loyalty to a member-city of the Lords' Alliance and must uphold its tenets and increase safety and prosperity along the Sword Coast. I'm sworn to bring honor and glory to my lord's house, whether by securing trade roads for a Waterdeep merchant-lord or vanquishing monsters upriver of Daggerford. I'm as deft with a blade as with a quill.",
	source: [["FRHoF", 32]],
	featsAdd: ["Lords' Alliance Agent"],
	descriptionFull: "You've pledged your loyalty to a member-city of the Lords' Alliance. As an Alliance agent, you must uphold the tenets of the Alliance and seek to increase safety and prosperity along the Sword Coast. You're sworn to bring honor and glory to your lord's house, whether that means securing trade roads for a merchant-lord of Waterdeep or vanquishing monsters upriver of Daggerford. You've trained in the arts of swordplay and statecraft and are as deft with a blade as you are with a quill.",
};
BackgroundList["moonwell pilgrim"] = {
	regExpSearch: /^(?=.*moonwell)(?=.*pilgrim).*$/i,
	name: "Moonwell Pilgrim",
	source: [["FRHoF", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Wisdom, and Charisma",
	skills: ["Nature", "Performance"],
	toolProfs: ["Painter's Supplies"],
	gold: 38,
	equipleft: [
		["Bedroll", "", 7],
		["Bell", "", ""],
		["Painter's supplies", "", 5],
		["Robe", "", 4],
		["String", "", ""],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Quarterstaff", "", 4],
		["Pouch", "", 1],
	],
	equip1stPage: { weapons: ["Quarterstaff"] },
	feature: "Moonwell Pilgrim",
};
BackgroundFeatureList["moonwell pilgrim"] = {
	description: "Like many who hail from the Moonshae Isles, I grew up revering the blessed land, its unique gods, and the mysterious shrines called moonwells. I undertook a quest to commune with every moonwell on (or off) the map. Along my journeys, I collected Moonshavian folk songs, painted landscapes of enchanting vistas, and even learned to wield a bit of primal magic.",
	source: [["FRHoF", 33]],
	featsAdd: [{ key: "magic initiate", choice: "druid" }],
	descriptionFull: "Like many who hail from the Moonshae Isles, you grew up revering the blessed land, its unique gods, and the mysterious shrines called the moonwells. As a moonwell pilgrim, you undertook a quest to visit and commune with every moonwell on (or off) the map. Along your idyllic journeys, you collected a repertoire of Moonshavian folk songs, painted landscapes of enchanting vistas, and even learned how to wield a bit of primal magic.",
};
BackgroundList["mulhorandi tomb raider"] = {
	regExpSearch: /^(?=.*mulhorandi)(?=.*tomb)(?=.*raider).*$/i,
	name: "Mulhorandi Tomb Raider",
	source: [["FRHoF", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Intelligence",
	skills: ["Investigation", "Religion"],
	toolProfs: ["Mason's Tools"],
	gold: 26,
	equipleft: [
		["Backpack, with:", "", 5],
		["Bedroll", "", 7],
		["Crowbar", "", 5],
		["Mason's tools", "", 8],
		["Rope", "", 5],
		["String", "", ""],
		["Tinderbox", "", 1],
		["Torch", 5, 1],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
		["Light hammer", "", 2],
		["10-ft ladder", "", 25],
		["10-ft pole", "", 7],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Dagger", "Light Hammer"] },
	feature: "Mulhorandi Tomb Raider",
};
BackgroundFeatureList["mulhorandi tomb raider"] = {
	description: "Growing up in a land of living god-kings, I heard countless stories of ancient empires and buried cities, where Mulhorand was a land overflowing with forgotten riches: priceless treasures awaiting anyone cunning and brave enough to seek them out. I've taken it upon myself to explore my homeland's crypts, tombs, and pyramids to reclaim my people's relics.",
	source: [["FRHoF", 33]],
	featsAdd: ["Lucky"],
	descriptionFull: "You grew up in a land of living god-kings, and as a child you were told countless stories of ancient empires and buried cities. In these tales, Mulhorand was a land overflowing with forgotten riches\u2014priceless treasures awaiting anyone cunning and brave enough to seek them out. You've taken it upon yourself to explore your homeland's crypts, tombs, and pyramids to reclaim your people's relics.",
};
BackgroundList["mythalkeeper"] = {
	regExpSearch: /mythalkeeper/i,
	name: "Mythalkeeper",
	source: [["FRHoF", 34]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Intelligence, Wisdom, and Charisma",
	skills: ["Arcana", "History"],
	toolProfs: ["Jeweler's Tools"],
	gold: 16,
	equipleft: [
		["Jeweler's tools", "", 2],
		["Perfume", "", ""],
		["Shovel", "", 5],
		["String", "", ""],
		["Waterskin", "", 5],
	],
	equipright: [
		["Robe", "", 4],
		["Quarterstaff", "", 4],
		["Pouch", "", 1],
	],
	equip1stPage: { weapons: ["Quarterstaff"] },
	feature: "Mythalkeeper",
};
BackgroundFeatureList["mythalkeeper"] = {
	description: "Mythals are sources of great magical power that can alter the Weave or even " + (typePF ? "the nature of " : "") + "reality. Most were constructed in antiquity, and many are now damaged or dormant. As a mythalkeeper from the Dalelands, I likely first " + (typePF ? "experienced" : "saw") + " a mythal in the ruins of Myth Drannor. I roam Faer\xFBn in search of other ruined places of power to learn about mythals, or even restore" + (typePF ? " a malfunctioning" : "") + " one.",
	source: [["FRHoF", 34]],
	featsAdd: ["Crafter"],
	descriptionFull: "Mythals are sources of great magical power that can alter the Weave or even the very nature of reality. Most were constructed in antiquity, and many have since been damaged or gone dormant. As a mythalkeeper from the Dalelands, your first experience with a mythal was likely in the ruins of Myth Drannor. You roam Faer\xFBn in search of other ruined places of power, hoping to learn more about the history and powers of mythals\u2014or even restore a malfunctioning one.",
};
BackgroundList["purple dragon squire"] = {
	regExpSearch: /^(?=.*purple)(?=.*dragon)(?=.*squire).*$/i,
	name: "Purple Dragon Squire",
	source: [["FRHoF", 34]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Wisdom, and Charisma",
	skills: ["Animal Handling", "Insight"],
	toolProfs: ["Navigator's Tools"],
	gold: 9,
	equipleft: [
		["Navigator's tools", "", 2],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Spear", "", 3],
	],
	equip1stPage: { weapons: ["Spear"] },
	feature: "Purple Dragon Squire",
};
BackgroundFeatureList["purple dragon squire"] = {
	description: "I've pledged my life to the safety of Cormyr and sought admission to its order of elite warriors: the Purple Dragon Knights. Before I can join officially, I must serve as a knight's squire. I've found a liege willing to take me on and teach me the order's ways. Will I uphold the " + (typePF ? "Purple Dragon Knights'" : "knights'") + " ideals of glory, honor, and strength and prove myself worthy of knighthood?",
	source: [["FRHoF", 34]],
	featsAdd: ["Purple Dragon Rook"],
	descriptionFull: "You've pledged your life to the safety of Cormyr and sought admission to that realm's order of elite warriors: the Purple Dragon Knights. But before you have the chance to join the ranks officially, you must first serve as a knight's squire. You've found a liege willing to take you on and teach you the order's ways. Will you uphold the Purple Dragon Knights' ideals of glory, honor, and strength and prove yourself worthy of knighthood?",
};
BackgroundList["rashemi wanderer"] = {
	regExpSearch: /^(?=.*rashemi)(?=.*wanderer).*$/i,
	name: "Rashemi Wanderer",
	source: [["FRHoF", 35]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Charisma",
	skills: ["Intimidation", "Perception"],
	toolProfs: ["Cartographer's Tools"],
	gold: 23,
	equipleft: [
		["Backpack, with:", "", 5],
		["Bedroll", "", 7],
		["Cartographer's tools", "", 6],
		["Hooded lantern", "", 2],
		["Oil, flasks of", 3, 1],
		["Rope", "", 5],
		["Tinderbox", "", 1],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Rashemi Wanderer",
};
BackgroundFeatureList["rashemi wanderer"] = {
	description: "I spent years wandering the highlands of Rashemen, a dangerous windswept heath that's dotted with ancient obelisks enchanted to imprison Fiends and home to dragons, gnolls, and other deadly creatures. Friendships are hard to find in such an isolated land, and I've learned to keep strangers at a distance.",
	source: [["FRHoF", 35]],
	featsAdd: ["Tough"],
	descriptionFull: "You spent years wandering the highlands of Rashemen, a dangerous windswept heath that's dotted with ancient obelisks enchanted to imprison Fiends and home to dragons, gnolls, and other deadly creatures. Friendships are hard to find in such an isolated land, and you've learned to keep strangers at a distance.",
};
BackgroundList["shadowmasters exile"] = {
	regExpSearch: /^(?=.*shadowmasters)(?=.*exile).*$/i,
	name: "Shadowmasters Exile",
	source: [["FRHoF", 35]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Charisma",
	skills: ["Acrobatics", "Stealth"],
	toolProfs: ["Thieves' Tools"],
	gold: 3,
	equipleft: [
		["Caltrops", "", 2],
		["Costume", "", 4],
		["Grappling hook", "", 4],
		["Iron spikes", 10, 0.5],
		["Mirror", "", 0.5],
		["Rope", "", 5],
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", 2, 1],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Shadowmasters Exile",
};
BackgroundFeatureList["shadowmasters exile"] = {
	description: "I trained my whole life to become a Shadowmaster, a member of the" + (typePF ? " mysterious" : "") + " thieves' guild that controls the realm of Thesk from behind the scenes. Stealth and quick reflexes were just the start of my education; I also honed my ruthlessness to keep the guild's secrets safe. But one wrong move led to my expulsion from the order. Now I must walk my own path.",
	source: [["FRHoF", 35]],
	featsAdd: ["Savage Attacker"],
	descriptionFull: "You trained your whole life to become a member of the Shadowmasters, the mysterious thieves' guild that controls the realm of Thesk from behind the scenes. Stealth and quick reflexes were just the start of your Shadowmaster education; you also needed to hone your ruthlessness to ensure the safety of the guild's secrets. But one wrong move led to your expulsion from the order. Now you must walk your own path.",
};
BackgroundList["spellfire initiate"] = {
	regExpSearch: /^(?=.*spellfire)(?=.*initiate).*$/i,
	name: "Spellfire Initiate",
	source: [["FRHoF", 36]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Charisma",
	skills: ["Arcana", "Perception"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 36,
	equipleft: [
		["Gaming set (same as proficiency)", "", ""],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Arcane focus (crystal or wand)", "", ""],
		["Pouch", 2, 1],
	],
	feature: "Spellfire Initiate",
};
BackgroundFeatureList["spellfire initiate"] = {
	description: "I bear the gift of spellfire: a rare form of magic that channels the raw power of the Weave. Wielding spellfire takes a heavy toll on the body. I've trained both mind and body to efficiently wield this sacred power.",
	source: [["FRHoF", 36]],
	featsAdd: ["Spellfire Spark"],
	descriptionFull: "You bear the gift of spellfire: a rare form of magic that channels the raw power of the Weave. Wielding spellfire takes a heavy toll on the body. You've trained both mind and body to efficiently wield this sacred power.",
};
BackgroundList["zhentarim mercenary"] = {
	regExpSearch: /^(?=.*zhentarim)(?=.*mercenary).*$/i,
	name: "Zhentarim Mercenary",
	source: [["FRHoF", 36]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Charisma",
	skills: ["Intimidation", "Perception"],
	toolProfs: ["Forgery Kit"],
	gold: 11,
	equipleft: [
		["Forgery kit", "", 5],
		["Hooded lantern", "", 2],
		["Oil, flasks of", 3, 1],
		["String", "", ""],
		["Tinderbox", "", 1],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Club", "", 2],
		["Dagger", "", 1],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Club", "Dagger"] },
	feature: "Zhentarim Mercenary",
};
BackgroundFeatureList["zhentarim mercenary"] = {
	description: "Maybe I needed the money, longed for a family, or am just good at getting the job done" + (typePF ? " by any means necessary" : "") + ". Whatever my reason, I enlisted with the Zhentarim, the most notorious mercenary guild in the Realms. Its leaders call it a family, but few families show as much dishonesty, nepotism, and corruption. I've honed my cunning, reflexes, and blade to climb its ranks.",
	source: [["FRHoF", 36]],
	featsAdd: ["Zhentarim Ruffian"],
	descriptionFull: "Maybe you needed the money. Maybe you longed for a family, no matter how dubious. Or maybe you're just good at getting the job done by any means necessary. Whatever your reason, you enlisted with the Zhentarim, the most notorious mercenary guild in the Realms. Though the Zhentarim's leaders insist the organization is more like a family than a shadowy syndicate, few families exhibit as much dishonesty, nepotism, and corruption as this one. You've honed your cunning, reflexes, and blade to climb the guild's ranks.",
};

// Feats - Origin
FeatsList["cult of the dragon initiate"] = {
	name: "Cult of the Dragon Initiate",
	source: [["FRHoF", 37]],
	type: "origin",
	description: function () {
		var txt = [
			"##Dragon's Tongue##. I know Draconic.",
			"##Dragon's Terror##. As a Magic action, a creature I see within 30 ft must make a DC 10 Wis save (8+Wis+Prof B) or be Frightened until my next turn ends; it's then immune for 24 h.",
			"##Inspired by Fear (1/SR)##. When I Frighten a creature, I can gain Heroic Inspiration if I lack it.",
		];
		if (typePF) {
			var DT = txt.splice(0, 1)[0];
			txt[1] += " " + DT;
		}
		return txt;
	}(),
	descriptionFull: [
		"You gain the following benefits.",
		"***Dragon's Tongue***. You know Draconic. If you already know Draconic when you select this feat, you instead learn one language of your choice from the language tables in the Player's Handbook or Chapter 2 of this book.",
		"***Dragon's Terror***. You can take a Magic action to instill terror in a creature you can see within 30 feet of yourself. The target must succeed on a Wisdom saving throw (DC 8 plus your Wisdom modifier and Proficiency Bonus) or have the Frightened condition until the end of your next turn. If the target succeeds on the save or when the effect ends for a target, the target is immune to this effect for 24 hours.",
		"***Inspired by Fear***. When you cause a creature to have the Frightened condition and you are the source of its fear, you can gain Heroic Inspiration if you lack it. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
	],
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Wis Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	languageProfs: ["Draconic"],
	extraLimitedFeatures: [{
		name: "Dragon Cult Initiate (Inspired by Fear)",
		usages: 1,
		recovery: "Short Rest",
	}],
	action: [["action", "Dragon Cult Initiate (Dragon's Terror)"]],
	removeeval: function () { RemoveFeat("Dragonscarred"); },
};
FeatsList["emerald enclave fledgling"] = {
	name: "Emerald Enclave Fledgling",
	source: [["FRHoF", 37]],
	type: "origin",
	description: [
		"##Speak with Animals##. I always have *Speak with Animals* prepared" + (typePF ? "" : " and can cast it using Int, Wis, or Cha (chosen with this feat)") + ". When I cast it as a Ritual, it lasts 8 hours.",
		"##Tag Team##. When I take the Help action, I can also switch places with a willing ally within 5 ft that isn't Incapacitated. This movement doesn't provoke Opportunity Attacks.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Speak with Animals***. You always have the *Speak with Animals* spell prepared and can cast it with any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat). When you cast this spell as a Ritual, its duration is 8 hours.",
		"***Tag Team***. When you take the Help action, you can switch places with a willing ally within 5 feet of yourself as part of that same action. This movement doesn't provoke Opportunity Attacks. You can't use this benefit if the ally has the Incapacitated condition.",
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared",
		spells: ["speak with animals"],
		selection: ["speak with animals"],
		firstCol: "markedbox",
	}],
	spellChanges: {
		"speak with animals": {
			duration: "10min|Rit: 8h",
			changes: "When I cast this spell as a Ritual, its duration is 8 hours.",
		},
	},
	removeeval: function () { RemoveFeat("Enclave Magic"); },
};
FeatsList["harper agent"] = {
	name: "Harper Agent",
	source: [["FRHoF", 37]],
	type: "origin",
	description: [
		"##Thieves' Cant##. I know Thieves' Cant.",
		"##Instrument Training##. I gain " + (typePF ? "a Musical Instrument proficiency." : "proficiency with a Musical Instrument of my choice."),
		"##Distracting Melody##. When I take the Help action to assist an ally's attack roll, the enemy I distract can be within 30 ft of me instead of within 5 ft, if it can see or hear me.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Thieves' Cant***. You know Thieves' Cant.",
		"***Instrument Training***. You gain proficiency with a Musical Instrument of your choice.",
		"***Distracting Melody***. When you take the Help action to assist an ally's attack roll, the enemy you're distracting can be within 30 feet of you, rather than within 5 feet of you, provided the enemy can see or hear you.",
	],
	toolProfs: [["A Musical Instrument", 1]],
	languageProfs: ["Thieves' Cant"],
	removeeval: function () { RemoveFeat("Harper Teamwork"); },
};
FeatsList["lords' alliance agent"] = {
	name: "Lords' Alliance Agent",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Inspiring Strike##. Once per turn when I score a Critical Hit" + (typePF ? "" : " against a creature") + ", I can give Heroic Inspiration to an ally " + (typePF ? "in" : "within") + " 30 ft that can see or hear me" + (typePF ? "." : " and lacks it."),
		"##Reassert Honor##. When an enemy I can see deals damage to an ally within 5 ft of me, I have Advantage on my next attack roll against that enemy before the end of my next turn.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Inspiring Strike***. Once per turn when you score a Critical Hit against a creature, you can choose an ally within 30 feet of yourself who can see or hear you and who lacks Heroic Inspiration. That ally gains Heroic Inspiration.",
		"***Reassert Honor***. When an enemy you can see deals damage to an ally of yours that is within 5 feet of you, you have Advantage on your next attack roll against that enemy before the end of your next turn.",
	],
	removeeval: function () { RemoveFeat("Lordly Resolve"); },
};
FeatsList["purple dragon rook"] = {
	name: "Purple Dragon Rook",
	source: [["FRHoF", 38]],
	type: "origin",
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Entreat***. You gain proficiency in one of the following skills: Insight, Performance, or Persuasion.",
		"***Rallying Cry***. When you roll Initiative and don't have the Incapacitated condition, you can choose a number of creatures equal to your Proficiency Bonus that you can see within 30 feet of yourself. Those creatures gain Heroic Inspiration.",
		"Once you use this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Purple Dragon Rook (Rallying Cry)",
	choicesNotInMenu: true,
	choices: ["Insight", "Performance", "Persuasion"],
	"insight": {
		description: [
			"##Entreat##. I gain proficiency in Insight.",
			"##Rallying Cry (1\xD7 per Long Rest)##. When I roll Initiative and am not Incapacitated, I can choose a number of creatures equal to my Proficiency Bonus that I can see within 30 ft. Those creatures gain Heroic Inspiration.",
		],
		skills: ["Insight"],
	},
	"performance": {
		description: [
			"##Entreat##. I gain proficiency in Performance.",
			"##Rallying Cry (1\xD7 per Long Rest)##. When I roll Initiative and am not Incapacitated, I can choose a number of creatures equal to my Proficiency Bonus that I can see within 30 ft. Those creatures gain Heroic Inspiration.",
		],
		skills: ["Performance"],
	},
	"persuasion": {
		description: [
			"##Entreat##. I gain proficiency in Persuasion.",
			"##Rallying Cry (1\xD7 per Long Rest)##. When I roll Initiative and am not Incapacitated, I can choose a number of creatures equal to my Proficiency Bonus that I can see within 30 ft. Those creatures gain Heroic Inspiration.",
		],
		skills: ["Persuasion"],
	},
};
FeatsList["spellfire spark"] = {
	name: "Spellfire Spark",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Magic Absorption##. Once per turn when I take damage from a spell or magical effect, I reduce it by 1d4, unless " + (typePF ? "" : "I'm ") + "Incapacitated.",
		"##Spellfire Flame##. I know *Sacred Flame* and can cast it using Int, Wis, or Cha (chosen with this feat). My Proficiency Bonus times per Long Rest, I can also cast it as a Bonus Action.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Magic Absorption***. Once per turn, when you take damage from a spell or magical effect, you reduce the total damage taken by 1d4. You can't use this benefit if you have the Incapacitated condition.",
		"***Spellfire Flame***. You learn the *Sacred Flame* cantrip. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat). You can also cast this cantrip as a Bonus Action a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Spellfire Spark (Sacred Flame as Bns)",
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Sacred Flame",
		spells: ["sacred flame"],
		selection: ["sacred flame"],
	}, {
		name: "Prof/LR as Bns",
		spells: ["sacred flame"],
		selection: ["sacred flame"],
	}],
	spellChanges: {
		"sacred flame": {
			firstCol: "oncelr",
			time: "Bns",
			changes: "I can cast this cantrip as a Bonus Action a number of times equal to my Proficiency Bonus per Long Rest.",
			affectsDuplicates: "firstOnly",
		},
	},
};
FeatsList["tyro of the gauntlet"] = {
	name: "Tyro of the Gauntlet",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Stand as One##. As a Reaction when an ally within 5 ft that isn't Incapacitated is subjected to an effect that would push or pull it, I can prevent it from being pushed or pulled.",
		"##Vigilant##. When I take the Ready action, the next attack" + (typePF ? "" : " roll") + " made against me before the start of my next turn has Disadvantage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Stand as One***. When an ally within 5 feet of you is subjected to an effect that would push or pull it, you can take a Reaction to prevent that ally from being pushed or pulled. To receive this benefit, the ally can't have the Incapacitated condition.",
		"***Vigilant***. When you take the Ready action, the next attack roll made against you has Disadvantage before the start of your next turn.",
	],
	action: [["reaction", " (Stand as One)"]],
	removeeval: function () { RemoveFeat("Order's Resilience"); },
};
FeatsList["zhentarim ruffian"] = {
	name: "Zhentarim Ruffian",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Exploit Opening##. When I roll damage for an Opportunity Attack, I can roll the damage dice twice and use either roll" + (typePF ? "." : " against the target."),
		"##Family First##. If I have Heroic Inspiration when I roll Initiative, I can expend it to give myself and my allies Advantage on that Initiative roll.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Exploit Opening***. When you roll damage for an Opportunity Attack, you can roll the damage dice twice and use either roll against the target.",
		"***Family First***. If you have Heroic Inspiration when you roll Initiative, you can expend it to give yourself and your allies Advantage on that Initiative roll.",
	],
	removeeval: function () { RemoveFeat("Zhentarim Tactics"); },
};

// Feats - General
FeatsList["cold caster"] = {
	name: "Cold Caster",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: function () {
		var txt = [
			"##Cantrip##. I learn *Ray of Frost*, or another Wizard cantrip if I already know it, using the ability increased by this feat as spellcasting ability.",
			"##Frostbite##. Once per turn when I hit a creature with an attack roll and deal Cold damage, it subtracts 1d4 from the next saving throw it makes before the end of my next turn.",
		];
		return typePF ? txt : txt.reverse();
	}(),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Cantrip***. You learn the *Ray of Frost* cantrip. If you already know it, you learn a different Wizard cantrip of your choice. The spell's spellcasting ability is the ability increased by this feat.",
		"***Frostbite***. Once per turn when you hit a creature with an attack roll and deal Cold damage, you can temporarily negate the creature's defenses. The creature subtracts 1d4 from the next saving throw it makes before the end of your next turn.",
	],
	spellcastingBonus: [{
		name: "Cantrip",
		"class": "wizard",
		level: [0, 0],
		selection: ["ray of frost"],
	}],
};
FeatsList["dragonscarred"] = {
	name: "Dragonscarred",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+, Cult of the Dragon Initiate Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("cult of the dragon initiate") !== -1;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution or Charisma by 1, to a maximum of 20.",
		"***Damage Resistance***. When you gain this feat, choose Acid, Cold, Fire, Lightning, or Poison. You have Resistance to the chosen damage type.",
		"***Fearsome Power***. When you deal damage to a creature as part of the Attack or Magic action on your turn, you can use the Dragon's Terror benefit of the Cult of the Dragon Initiate feat as a Bonus Action this turn.",
	],
	scorestxt: "+1 Constitution or Charisma",
	action: [["bonus action", "Dragon's Terror (if damage dealt)"]],
	choicesNotInMenu: true,
	choices: ["Acid", "Cold", "Fire", "Lightning", "Poison"],
	"acid": {
		description: [
			"##Damage Resistance##. I have Resistance to Acid damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Acid"],
	},
	"cold": {
		description: [
			"##Damage Resistance##. I have Resistance to Cold damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Cold"],
	},
	"fire": {
		description: [
			"##Damage Resistance##. I have Resistance to Fire damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Fire"],
	},
	"lightning": {
		description: [
			"##Damage Resistance##. I have Resistance to Lightning damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Lightning"],
	},
	"poison": {
		description: [
			"##Damage Resistance##. I have Resistance to Poison damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Poison"],
	},
};
FeatsList["enclave magic"] = {
	name: "Enclave Magic",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+, Emerald Enclave Fledgling Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("emerald enclave fledgling") !== -1;
	},
	description: [
		"##Friend to Animals##. I have " + (typePF ? "Adv on" : "Advantage on ability") + " checks to Influence Beasts.",
		"##Two Hearts, One Mind##. I always have *Beast Sense* prepared, using the ability increased by this feat as spellcasting ability. I can cast it once per Long Rest without a spell slot, and then it doesn't require Concentration.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Friend to Animals***. You have Advantage on ability checks when taking the Influence action with Beasts.",
		"***Two Hearts, One Mind***. You always have the *Beast Sense* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. When you cast it without a spell slot using this feature, it doesn't require Concentration. You can also cast the spell using any spell slots you have of the appropriate level. The spell's spellcasting ability is the ability increased by this feat.",
	],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["beast sense"],
		selection: ["beast sense"],
		firstCol: "oncelr+markedbox",
	}],
	spellChanges: {
		"beast sense": {
			duration: "Conc, 1h | 1h",
			changes: "I can cast *Beast Sense* once per Long Rest without a spell slot and then it doesn't require Concentration.",
		},
	},
};
FeatsList["fairy trickster"] = {
	name: "Fairy Trickster",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: [
		"##Faerie Trod Trotter##. When I " + (typePF ? "Disengage" : "take the Disengage action") + " on my turn, Difficult Terrain doesn't cost me extra movement for the rest of that turn.",
		"##Flustering Strike (Prof B/LR)##. When I hit a creature with an attack, I can have it make a DC 10 Wis save (8+ABI+Prof B) or have Disadv on saves until my next turn ends.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Charisma by 1, to a maximum of 20.",
		"***Faerie Trod Trotter***. When you take the Disengage action on your turn, Difficult Terrain doesn't cost you extra movement for the rest of that turn.",
		"***Flustering Strike***. When you hit a creature with an attack roll, you can attempt to fluster the target. The target must succeed on a Wisdom saving throw (DC 8 plus the ability modifier of the score increased by this feat and your Proficiency Bonus) or have Disadvantage on saving throws until the end of your next turn.",
		"You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Fairy Trickster (Flustering Strike)",
};
FeatsList["genie magic"] = { // NOG TESTEN
	name: "Genie Magic",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "As a Magic action once per Long Rest, I can cast a level 1 Sorcerer spell of my choice that has a casting time of an action, without a spell slot and using the ability increased by this feat as spellcasting ability. From character level 11, it is cast as if using a level 2 spell slot, and from level 17 as if using a level 3 spell slot.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Wish Magic***. As a Magic action, you can cast a level 1 spell of your choice from the Sorcerer spell list that has a casting time of an action. Once you use this benefit, you can't do so again until you finish a Long Rest. The spell's spellcasting ability is the ability increased by this feat.",
		"When you reach level 11, the spell you cast with this feat is cast as though using a level 2 spell slot.",
		"When you reach level 17, the spell is cast as though using a level 3 spell slot.",
	],
	usages: 1,
	recovery: "Long Rest",
	eval: function () {
		CurrentSpells["genie magic"] = {
			name: "Genie Magic (feat)",
			list: { "class": ["sorcerer"], level: [1, 1] },
			known: { spells: 20 },
			bonus: {
				bon0: {
					name: "Either select spells",
					spells: [],
				},
				bon1: {
					name: 'or select "Full List"',
					spells: [],
				},
				bon2: {
					name: "on the bottom left",
					spells: [],
				},
			},
			typeList: 4,
			refType: "item",
			allowUpCasting: false,
			firstCol: "Lv",
		};
		SetStringifieds("spells"); CurrentUpdates.types.push("spells");
	},
	removeeval: function () {
		delete CurrentSpells["genie magic"];
	},
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				if (spName === "genie magic" && spType.indexOf("bonus") === -1) {
					spList.notspells = Object.keys(SpellsList).filter(function (spell) {
						return !/\b(Act|1 a)\b/i.test(SpellsList[spell].time);
					});
					CurrentSpells[spName].allowUpCasting = classes.totallevel >= 11;
				}
			},
			"",
		],
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spName === "genie magic") {
					spellObj.firstCol = classes.totallevel < 11 ? 1 : classes.totallevel < 17 ? 2 : 3;
				}
			},
			"",
		],
	},
};
FeatsList["harper teamwork"] = {
	name: "Harper Teamwork",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+, Harper Agent Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("harper agent") !== -1;
	},
	description: [
		"##Withering Wordplay##. When I take the Help action to assist an ally" + (typePF ? " attack" : "'s attack roll against") + " an enemy, that enemy also has " + (typePF ? "Disadv" : "Disadvantage") + " on its first save before " + (typePF ? "my next turn starts." : "the start of my next turn."),
		"##Inspiring Willpower##. If I succeed on a save to end being Frightened or Paralyzed, I can also end that condition for one ally I can see within 30 ft.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Charisma by 1, to a maximum of 20.",
		"***Withering Wordplay***. When you take the Help action to assist an ally's attack roll against an enemy, that enemy also has Disadvantage on the first saving throw it makes before the start of your next turn.",
		"***Inspiring Willpower***. If you succeed on a saving throw to end the Frightened or Paralyzed condition on yourself, you can choose one ally you can see within 30 feet of yourself that has the same condition. That condition immediately ends for that ally.",
	],
};
FeatsList["lordly resolve"] = {
	name: "Lordly Resolve",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+, Lords' Alliance Agent Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("lords' alliance agent") !== -1;
	},
	description: "As a Bonus Action once per Long Rest, up to " + (typePF ? "3" : "three") + " creatures within 60 ft that can see me can each use a Reaction to" + (typePF ? "" : " right themselves and") + " end being Prone, " + (typePF ? "if" : "provided") + " their Speed isn't 0. " + (typePF ? "For" : "Additionally, for") + " 1 min or until I'm Incapacitated, they can't be possessed, Charmed, or Frightened; if they already are, they have Advantage on saves against that effect.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Charisma by 1, to a maximum of 20.",
		"***Standard Bearer***. As a Bonus Action, choose up to three creatures within 60 feet of yourself that can see you. Each target can immediately take a Reaction to right itself and end the Prone condition, provided its Speed isn't 0. Additionally, you bolster the targets' resolve, which lasts for 1 minute or until you have the Incapacitated condition. While bolstered, a target can't be possessed or gain the Charmed or Frightened condition; if a target is already possessed, Charmed, or Frightened, the target has Advantage on any new saving throw against the relevant effect.",
		"Once you use this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	action: [["bonus action", ""]],
};
FeatsList["mythal touched"] = {
	name: "Mythal Touched",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "As a Reaction once per Long Rest when a spell attack hits me or I fail a saving throw against a spell, I can roll on the Mythal-Touched Magic table to create a magical effect (see Notes page). If an effect requires a saving throw, its DC is 10 (8 + ABI modifier + Proficiency Bonus).",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Mythal Ward***. If a spell attack hits you or you fail a saving throw against a spell, you can take a Reaction to roll on the Mythal-Touched Magic table to create a magical effect. If an effect requires a saving throw, the DC equals 8 plus the modifier of the ability increased by this feat and your Proficiency Bonus.",
		"You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
		"**Mythal-Touched Magic Table**",
		[
			["1d20", "Effect"],
			["1-2", "You and each creature within 15 feet of you make a Dexterity saving throw, taking Force damage equal to 1d8 times the level of the triggering spell on a failed save or half as much damage on a successful one."],
			["3-7", "You and the triggering spell's caster form a telepathic link for 1 hour."],
			["8-10", "Gravity is reversed in a 15-foot-radius, 60-foot-tall Cylinder centered on you for 1 minute, per the *Reverse Gravity* spell."],
			["11-13", "You and the triggering spell's caster each make a Constitution saving throw. On a failed save, the creature has the Stunned condition until the end of its next turn."],
			["14-17", "You gain a +2 bonus to AC for 1 minute, potentially turning the triggering spell into a miss if it was a spell attack."],
			["18-19", "Any flammable, nonmagical object within 10 feet of the triggering spell's caster that isn't being worn or carried by another creature bursts into flame, takes 1d4 Fire damage, and is burning."],
			["20", "The triggering spell dissipates with no effect, and the action, Bonus Action, or Reaction used to cast it is wasted. If that spell was cast with a spell slot, the slot isn't expended."],
		],
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	action: [["reaction", ""]],
	toNotesPage: [{
		name: "Mythal Ward",
		useDescriptionFull: function (str) {
			return str.replace(/^[\s\S]*?Mythal Ward.*?\. /, "").replace("hits I", "hits me");
		},
	}],
};
FeatsList["order's resilience"] = {
	name: "Order's Resilience",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+, Tyro of the Gauntlet Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("tyro of the gauntlet") !== -1;
	},
	description: [
		"##Resurge##. When I have the Prone condition, I can right myself with only 5 ft of movement.",
		"##Stronger Together##. If I'm within 5 ft of an ally that isn't Incapacitated, I and that ally have Advantage on Strength saving throws. I can't use this benefit while I'm Incapacitated.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Resurge***. When you have the Prone condition, you can right yourself with only 5 feet of movement.",
		"***Stronger Together***. If you are within 5 feet of an ally that doesn't have the Incapacitated condition, you and that ally have Advantage on Strength saving throws. You can't use this benefit while you have the Incapacitated condition.",
	],
	savetxt: { text: ["Adv on Str saves if within 5 ft of ally"] },
};
FeatsList["purple dragon commandant"] = {
	name: "Purple Dragon Commandant",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+, Purple Dragon Rook Feat or Martial Weapon Proficiency",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (CurrentFeats.known.indexOf("purple dragon rook") !== -1 || v.martialWeaponsProf);
	},
	description: [
		"##Last Stand##. I have Advantage on attack rolls while I'm Bloodied.",
		"##Encourage Ally##. As a Bonus Action, one ally I can see within 30 ft gains 2d6+0 (ABI mod) Temporary Hit Points. I can do this a number of times equal to my Proficiency Bonus, and regain all uses when I finish a Long Rest.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity by 1, to a maximum of 20.",
		"***Encourage Ally***. As a Bonus Action, you bolster one ally you can see within 30 feet. The ally gains Temporary Hit Points equal to 2d6 plus the modifier of the ability score increased by this feat. You can take this Bonus Action a number of times equal to your Proficiency Bonus, and you regain all uses when you finish a Long Rest.",
		"***Last Stand***. You have Advantage on attack rolls while Bloodied.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Purple Dragon Comdt (Encourage Ally)",
	action: [["bonus action", ""]],
};
FeatsList["spellfire adept"] = {
	name: "Spellfire Adept",
	source: [["FRHoF", 41]],
	type: "general",
	prerequisite: "Level 4+, Spellfire Spark Feat or Spellcasting or Pact Magic Features",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (CurrentFeats.known.indexOf("spellfire spark") !== -1 || v.isSpellcastingClass);
	},
	description: [
		"##Fueled Spellfire##. Once per turn when a spell I cast deals Radiant damage, I can expend up to two Hit Point Dice, roll them, and add the total to one damage roll of the spell.",
		"##Searing Spellfire##. When I make a damage roll that deals Radiant damage, it ignores Resistance to Radiant damage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Fueled Spellfire***. Once per turn, when a spell you cast deals Radiant damage, you can expend up to two Hit Point Dice, roll them, and add the total rolled to one damage roll of the spell.",
		"***Searing Spellfire***. When you make a damage roll that deals Radiant damage, it ignores Resistance to Radiant damage.",
	],
};
FeatsList["street justice"] = {
	name: "Street Justice",
	source: [["FRHoF", 41]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: [
		typePF ? "##Headlock##. Allies have Adv on attacks vs a creature I Grapple." : "##Headlock##. My allies have Advantage on attack rolls against a creature Grappled by me.",
		"##Sturdy Knot##. When I bind a creature with a Chain, Manacles, or Rope, I add my Proficiency Bonus to the DC to escape or burst it.",
		"##Tough Talk##. A creature's Hostile attitude doesn't give me " + (typePF ? "Disadv" : "Disadvantage") + " on Charisma (Intimidation) checks to influence it.",
	].join(typePF ? "\n" : " "),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity by 1, to a maximum of 20.",
		"***Headlock***. Your allies have Advantage on attack rolls against a creature Grappled by you.",
		"***Sturdy Knot***. When you use Chain, Manacles, or Rope to bind a creature, add your Proficiency Bonus to the DC to escape or burst the Chain, Manacles, or Rope.",
		"***Tough Talk***. A creature's Hostile attitude doesn't impose Disadvantage on your Charisma (Intimidation) checks to influence that creature.",
	],
};
FeatsList["zhentarim tactics"] = {
	name: "Zhentarim Tactics",
	source: [["FRHoF", 41]],
	type: "general",
	prerequisite: "Level 4+, Zhentarim Ruffian Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("zhentarim ruffian") !== -1;
	},
	description: [
		"##Retaliate##. As a Reaction after a creature within 5 ft hits me with a melee attack, I can make an Opportunity Attack against it.",
		"##Versatile Merc##. When I finish a Long Rest, I choose a skill I'm proficient in. I have Expertise in it until I finish my next Long Rest.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Charisma by 1, to a maximum of 20.",
		"***Retaliate***. Immediately after a creature within 5 feet of you hits you with a melee attack, you can make an Opportunity Attack against that creature.",
		"***Versatile Merc***. When you finish a Long Rest, choose a skill in which you have proficiency. You have Expertise in that skill until you finish your next Long Rest.",
	],
	action: [["reaction", "Retaliate (after I'm hit in melee)"]],
};

// Feats - Epic Boons
FeatsList["boon of bloodshed"] = {
	name: "Boon of Bloodshed",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Killer's Fortune##. When an enemy I can see " + (typePF ? "drops to 0 HP, I have Adv on my next attack roll" : "is reduced to 0 Hit Points, I gain Advantage on the next attack roll I make") + " before the end of my next turn.",
		"##Power from Pain##. Once per turn when I make an attack roll while Bloodied, I can deal extra damage equal to my Proficiency Bonus to the target, of the attack's damage type.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Killer's Fortune***. When an enemy you can see is reduced to 0 Hit Points, you gain Advantage on the next attack roll you make before the end of your next turn.",
		"***Power from Pain***. Once per turn, when you make an attack roll while Bloodied, you can deal extra damage to the target equal to your Proficiency Bonus. The extra damage's type is the same as the attack's type.",
	],
};
FeatsList["boon of bountiful health"] = {
	name: "Boon of Bountiful Health",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Augmented Health##. When I gain Temporary Hit Points, I increase the number by 5.",
		"##Superior Recuperation##. When I spend Hit Point Dice to regain Hit Points, I can use the highest number possible for each die instead of rolling it.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Augmented Health***. When you gain Temporary Hit Points, increase the number of Temporary Hit Points you gain by 5.",
		"***Superior Recuperation***. When you spend one or more Hit Point Dice to regain Hit Points, you can instead use the highest number possible for each die.",
	],
};
FeatsList["boon of communication"] = {
	name: "Boon of Communication",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Mental Communication##. I have telepathy with a range of 120 ft.",
		"##Cunning Speaker##. I don't have Disadvantage on ability checks to influence Hostile creatures.",
		"##Gifted Interpreter##. I understand the literal meaning of any language I hear, see signed, or see written.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Cunning Speaker***. You don't have Disadvantage on ability checks to influence Hostile creatures.",
		"***Gifted Interpreter***. You understand the literal meaning of any language you hear or see signed, and you can understand the literal meaning of any written language you see.",
		"***Mental Communication***. You gain telepathy with a range of 120 feet.",
	],
	vision: [["Telepathy", 120]],
};
FeatsList["boon of desperate resilience"] = {
	name: "Boon of Desperate Resilience",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: "While I am Bloodied, I have Resistance to every damage type except Force.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Constitution by 1, to a maximum of 30.",
		"***Defense of Body and Mind***. While you are Bloodied, you have Resistance to every damage type except Force.",
	],
	dmgres: [["All -Force", "All -Force (Bloodied)"]],
};
FeatsList["boon of exquisite radiance"] = {
	name: "Boon of Exquisite Radiance",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Eternal Rest##. Creatures I reduce to 0 " + (typePF ? "HP" : "Hit Points") + " can't become Undead.",
		"##Powerful Radiance##. Once per Long Rest when I make a damage roll that deals Radiant damage, I can use the highest number possible for each damage die instead of rolling.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Eternal Rest***. Creatures you reduce to 0 Hit Points can't become Undead.",
		"***Powerful Radiance***. When you make a damage roll that deals Radiant damage, you can instead use the highest number possible for each damage die. Once you use this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Exquisite Radiance Boon (maximize)",
};
FeatsList["boon of fluid forms"] = {
	name: "Boon of Fluid Forms",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		typePF ? "##Hardy Transform##. +20 Temp HP if I gain any when I shape-shift." : "##Hardy Transformation##. When I gain Temp HP when I shape-shift, I gain +20 Temp HP.",
		"##Shapechanger (1/LR)##. As a Magic action, I can shape-shift into a Beast, Humanoid, or Monstrosity of CR 10 or lower for 1 hour, gaining Temp HP equal to its HP (+20*). It ends early if I have no Temp HP left or I return as a Magic action. See Notes" + (typePF ? "." : " page."),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Shapechanger***. You can take a Magic action to shape-shift into a Beast, Humanoid, or Monstrosity with a Challenge Rating no higher than 10. When you shape-shift, you gain a number of Temporary Hit Points equal to the Hit Points of the form. The shape-shifting effect lasts for 1 hour, and it ends early if you have no Temporary Hit Points left or if you take a Magic action to return to your true form.",
		"Your game statistics are replaced by the stat block of the chosen form, but you retain your creature type; alignment; personality; Intelligence, Wisdom, and Charisma scores; Hit Points; Hit Point Dice; proficiencies; and ability to communicate. If you have the Spellcasting or Pact Magic feature, you retain it too. Upon shape-shifting, you determine whether your equipment drops to the ground or changes in size and shape to fit the new form while you're in it.",
		"Once you use this benefit, you can't do so again until you finish a Long Rest.",
		"***Hardy Transformation***. When you gain Temporary Hit Points when you shape-shift, increase that number of Temporary Hit Points by 20.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Fluid Forms Boon (Shapechanger)",
	action: [["action", "Fluid Forms Boon (shape-shift/return)"]],
	toNotesPage: [{
		name: "Shapechanger",
		note: [
			"As a Magic action, I can shape-shift into a Beast, Humanoid, or Monstrosity with a Challenge Rating no higher than 10. When I shape-shift, I gain a number of Temporary Hit Points equal to the Hit Points of the form + 20 (Hardy Transformation). The shape-shifting effect lasts for 1 hour, and it ends early if I have no Temporary Hit Points left or if I take a Magic action to return to my true form.",
			"My game statistics are replaced by the stat block of the chosen form, but I retain my creature type; alignment; personality; Intelligence, Wisdom, and Charisma scores; Hit Points; Hit Point Dice; proficiencies; and ability to communicate. If I have the Spellcasting or Pact Magic feature, I retain it too. Upon shape-shifting, I determine whether my equipment drops to the ground or changes in size and shape to fit the new form while I'm in it.",
			"Once I use this benefit, I can't do so again until I finish a Long Rest.",
		],
	}],
};
FeatsList["boon of fortune's favor"] = {
	name: "Boon of Fortune's Favor",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: "When I fail a saving throw, I can reroll it and must use the new roll. Once I use this benefit, I can't do so again until the start of my next turn.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Saving Throw Reroll***. When you fail a saving throw, you can reroll it and must use the new roll. Once you use this benefit, you can't do so again until the start of your next turn.",
	],
};
FeatsList["boon of poison mastery"] = {
	name: "Boon of Poison Mastery",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Antitoxic##. I have Immunity to Poison damage and the Poisoned condition.",
		"##Perfect Poisoner##. Once per turn when I roll dice for the Poison damage a creature takes from my attack, spell, or feature, I can instead use the highest number possible for each die.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Antitoxic***. You have Immunity to Poison damage and the Poisoned condition.",
		"***Perfect Poisoner***. Once per turn, when you roll dice to determine Poison damage a creature takes from your attack, spell, or feature, you can instead use the highest number possible for each die.",
	],
	savetxt: { immune: ["Poison", "Poisoned"] },
};
FeatsList["boon of revelry"] = {
	name: "Boon of Revelry",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Inspire Dance##. I always have *Otto's Irresistible Dance* prepared and can cast it 1/LR without a spell slot. It requires no components and damage doesn't break my Concentration on it.",
		"##Sing Out##. While " + (typePF ? "Charmed by it, a creature" : "a creature is Charmed by this spell, it") + " can't cast spells with Verbal components and sings" + (typePF ? "" : " delightful") + " nonsense if it can sing.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Inspire Dance***. You always have the *Otto's Irresistible Dance* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it that way when you finish a Long Rest. You can also cast the spell using any spell slots you have of the appropriate level.",
		"When you cast the spell, it requires no spell components, and taking damage doesn't break your Concentration on it.",
		"***Sing Out***. While a creature that failed its saving throw against your *Otto's Irresistible Dance* has the Charmed condition from that spell, it can't cast spells with Verbal components, and it sings delightful nonsense if it can sing.",
	],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["otto's irresistible dance"],
		selection: ["otto's irresistible dance"],
		firstCol: "oncelr+markedbox",
	}],
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey === "otto's irresistible dance") {
					spellObj.components = "";
					spellObj.description = spellObj.description.replace("Charmed", "Charm").replace("no move", "no move/V spells").replace("vs it", "it").replace("Act repeat save", "Act to save");
					return true;
				}
			},
			"When I cast *Otto's Irresistible Dance*, it requires no spell components, and taking damage doesn't break my Concentration on it. The Charmed creature can't cast spells with Verbal components, and it sings delightful nonsense if it can sing.",
		],
	},
};
FeatsList["boon of terror"] = {
	name: "Boon of Terror",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		typePF ? "I get Frightened Immunity \x26 Intimidation proficiency+Expertise." : "##Fearless, Intimidating##. I have Frightened Immunity and Intimidation proficiency \x26 Expertise.",
		"##Flee, Fools! (1/SR)##. As a Reaction when a Frightened creature I can see starts its turn within 60 ft not behind Total Cover, I can have it make a DC 10 Wis save (8 + Cha mod + Prof " + (typePF ? "B" : "Bonus") + ") or it must spend its turn fleeing from me by its fastest means. [+1 " + (typePF ? "Cha]" : "Charisma]"),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Charisma score by 1, to a maximum of 30.",
		"***Fearless***. You have Immunity to the Frightened condition.",
		"***Flee, Fools!***. When a creature with the Frightened condition starts its turn within 60 feet of you, you can take a Reaction to stoke its terror, provided you can see the creature and it isn't behind Total Cover. If you do so, the creature must succeed on a Wisdom saving throw (DC 8 plus your Charisma modifier and your Proficiency Bonus) or spend its turn moving away from you by the fastest available means. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
		"***Intimidating***. You gain Proficiency in the Intimidation skill if you don't already have it. You also gain Expertise in Intimidation.",
	],
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Cha Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	usages: 1,
	recovery: "Short Rest",
	limfeaname: "Boon of Terror (Flee, Fools!)",
	skills: [["Intimidation", "full"]],
	savetxt: { immune: ["Frightened"] },
	action: [["reaction", ""]],
	scores: [0, 0, 0, 0, 0, 1],
	scoresMaxLimited: [0, 0, 0, 0, 0, 30],
};
FeatsList["boon of the bright sun"] = {
	name: "Boon of the Bright Sun",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Daylight Presence##. As a Bonus Action, I radiate a 30-ft Emanation of Bright sunlight, until I dismiss it (no action), die, or am Incapacitated. It dispels any spell's *Darkness* it overlaps.",
		"##Fortifying Light##. While " + (typePF ? "it's" : "my Daylight Presence is") + " active, at the start of each of my turns, allies I can see in it and I gain 10 " + (typePF ? "Temp HP." : "Temporary Hit Points."),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Daylight Presence***. As a Bonus Action, you radiate a 30-foot Emanation of Bright Light that is sunlight. If any of the Emanation's area overlaps with an area of *Darkness* created by a spell, that spell is dispelled. The Emanation lasts until you dismiss it (no action required), die, or have the Incapacitated condition.",
		"***Fortifying Light***. When your Daylight Presence is active, at the start of each of your turns, you and allies you can see in your Daylight Presence gain 10 Temporary Hit Points.",
	],
	action: [["bonus action", " (Daylight Presence)"]],
};
FeatsList["boon of the furious storm"] = {
	name: "Boon of the Furious Storm",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+; Spellcasting or Pact Magic Feature",
	prereqeval: function (v) {
		return v.characterLevel >= 19 && v.isSpellcastingClass;
	},
	description: [
		"##Eye of the Storm##. I have Resistance to Lightning and Thunder damage, and Immunity to them while I'm Bloodied.",
		"##Storm's Strength##. Creatures have Disadvantage on saving throws against my spells that deal Lightning or Thunder damage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Eye of the Storm***. You have Resistance to Lightning and Thunder damage. While you are Bloodied, you have Immunity to Lightning and Thunder damage.",
		"***Storm's Strength***. Creatures have Disadvantage on saving throws against your spells that deal Lightning or Thunder damage.",
	],
	dmgres: ["Lightning", "Thunder"],
	savetxt: { immune: ["Lightning (Bloodied)", "Thunder (Bloodied)"] },
};
FeatsList["boon of the soul drinker"] = {
	name: "Boon of the Soul Drinker",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Siphon Life##. As a Reaction when an enemy within 120 ft of me is reduced to 0 Hit Points, I can regain 50 Hit Points. Once I use this benefit, I can't use it again until I finish a Short Rest.",
		"##Grave Resistance##. I have Resistance to Cold and Necrotic damage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Grave Resistance***. You have Resistance to Cold damage and Necrotic damage.",
		"***Siphon Life***. When an enemy within 120 feet of you is reduced to 0 Hit Points, you can take a Reaction to regain 50 Hit Points. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
	],
	usages: 1,
	recovery: "Short Rest",
	limfeaname: "Soul Drinker Boon (Siphon Life)",
	dmgres: ["Cold", "Necrotic"],
	action: [["reaction", ""]],
};

[ // Add ability score choices to the feats
	// General Feats
	{ key: "cold caster", abilities: ["Intelligence", "Wisdom", "Charisma"], bSpellcastingAbility: true },
	{ key: "enclave magic", abilities: ["Intelligence", "Wisdom", "Charisma"], bSpellcastingAbility: true },
	{ key: "fairy trickster", abilities: ["Dexterity", "Charisma"], bAbilityCalculate: true, bAddDescriptionAbbreviations: !typePF },
	{ key: "genie magic", abilities: ["Intelligence", "Wisdom", "Charisma"], bSpellcastingAbility: true },
	{ key: "harper teamwork", abilities: ["Dexterity", "Charisma"], bAddDescriptionAbbreviations: typePF },
	{ key: "lordly resolve", abilities: ["Strength", "Charisma"], bAddDescriptionAbbreviations: true },
	{ key: "mythal touched", abilities: ["Intelligence", "Wisdom", "Charisma"], bAbilityCalculate: true },
	{ key: "order's resilience", abilities: ["Strength", "Wisdom", "Charisma"], bAddDescriptionAbbreviations: typePF },
	{ key: "purple dragon commandant", abilities: ["Strength", "Dexterity"], bAbilityCalculate: true, bAbilityCalculate2d6: true },
	{ key: "spellfire adept", abilities: ["Intelligence", "Wisdom", "Charisma"], bAddDescriptionAbbreviations: typePF },
	{ key: "street justice", abilities: ["Strength", "Dexterity"] },
	{ key: "zhentarim tactics", abilities: ["Dexterity", "Charisma"] },
	// Epic Boons
	{ key: "boon of bloodshed", iScoresMaximum: 30, bAddDescriptionAbbreviations: true },
	{ key: "boon of bountiful health", iScoresMaximum: 30 },
	{ key: "boon of communication", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30 },
	{ key: "boon of desperate resilience", abilities: ["Strength", "Constitution"], iScoresMaximum: 30 },
	{ key: "boon of exquisite radiance", iScoresMaximum: 30 },
	{ key: "boon of fluid forms", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30, bAddDescriptionAbbreviations: true },
	{ key: "boon of fortune's favor", iScoresMaximum: 30 },
	{ key: "boon of poison mastery", iScoresMaximum: 30, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of revelry", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of the bright sun", abilities: ["Constitution", "Wisdom", "Charisma"], iScoresMaximum: 30, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of the furious storm", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30 },
	{ key: "boon of the soul drinker", iScoresMaximum: 30 },
].forEach(function (entry) {
	if (entry.bAddNameAbbreviations === undefined) entry.bAddNameAbbreviations = typePF;
	var oFeat = FeatsList[entry.key];
	addAbilityScoreChoicesToFeat(oFeat, entry.abilities, entry.iScoresMaximum, entry.bAddNameAbbreviations, entry.bAddDescriptionAbbreviations);
	// The feat's spellcasting ability, or a number in its text, depends on the ability score it increases
	if ((!entry.bSpellcastingAbility && !entry.bAbilityCalculate) || !oFeat.choices) return;
	for (var i = 0; i < oFeat.choices.length; i++) {
		var sAbi = oFeat.choices[i];
		var sAbiLC = sAbi.toLowerCase();
		var oChoice = oFeat[sAbiLC];
		if (entry.bSpellcastingAbility) {
			oChoice.spellcastingAbility = AbilityScores[sAbiLC].index + 1;
			oChoice.description = oChoice.description.replace("the ability increased by this feat", sAbi);
		}
		if (entry.bAbilityCalculate) oChoice.calculate = FRHoF_functions.abilityCalculate(sAbi, entry.bAbilityCalculate2d6);
	}
});

// Spells
SpellsList["alustriel's mooncloak"] = {
	name: "Alustriel's Mooncloak",
	classes: ["bard", "druid", "ranger", "wizard"],
	source: [["FRHoF", 142]],
	level: 5,
	school: "Abjur",
	time: "Act",
	range: "S:20-ft rad",
	components: "V,S,M\u0192",
	compMaterial: "A moonstone worth 50+ GP",
	duration: "Conc, 1 min",
	description: "I and allies in aura gain Half Cover and Cold, Lightning, and Radiant Resistance (50gp); I can end it to:",
	descriptionFull: [
		"For the duration, moonlight fills a 20-foot Emanation originating from you with Dim Light. While in that area, you and your allies have Half Cover and Resistance to Cold, Lightning, and Radiant damage.",
		"While the spell lasts, you can use one of the following options, ending the spell immediately:",
		" \u2022 **Liberation**. When you fail a saving throw to avoid or end the Frightened, Grappled, or Restrained condition, you can take a Reaction to succeed on the save instead.",
		" \u2022 **Respite**. As a Magic action, you or an ally within the area regains Hit Points equal to 4d10 plus your spellcasting ability modifier.",
	],
	dependencies: ["alustriel's mooncloak-1-end early"],
	withoutDependencies: {
		description: "Me \x26 allies Half Cover, Resist. Cold/Lightn./Rad.; end: auto-save or heal 4d10+spell mod HP (50gp)",
		descriptionShorter: "Me+allies \xBD Cover, Resist. Cold/Lightn./Rad.; end: auto-save or heal 4d10+spell mod HP (50gp)",
		dynamicDamageBonus: { multipleDmgMoments: false },
	},
};
SpellsList["alustriel's mooncloak-1-end early"] = {
	name: "A's Mooncloak: End Early",
	source: [["FRHoF", 142]],
	level: 5,
	school: "Abjur",
	time: "Re/Act",
	range: "Self/20 ft",
	components: "option",
	duration: "Instantaneous",
	description: "React: pass save if I fail vs Frightened/Grappled/Restrained; OR Act: I or ally heal 4d10+spell mod HP",
	descriptionShorter: "React: pass save if I fail vs Frighten/Grapple/Restrain; OR Act: I or ally heal 4d10+spell mod HP",
	descriptionFull: SpellsList["alustriel's mooncloak"].descriptionFull.slice(1).concat([
		"These are options of the *Alustriel's Mooncloak* spell, see the line above for its full description.",
	]),
	firstCol: "\u27a5",
};
SpellsList["backlash"] = {
	name: "Backlash",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["FRHoF", 142]],
	level: 4,
	school: "Abjur",
	time: "React",
	timeFull: "Reaction, which you take in response to taking damage",
	range: "60 ft",
	components: "V",
	duration: "Instantaneous",
	save: "Con",
	description: "Reduce dmg by 4d6+1d6/SL+spell mod; attacker in range 4d6+1d6/SL Force dmg, save half",
	descriptionFull: [
		"You ward yourself against destructive energy, reducing the damage taken by 4d6 plus your spellcasting ability modifier.",
		"If the triggering damage was from a creature within range, you can force the creature to make a Constitution saving throw. The creature takes 4d6 Force damage on a failed save or half as much damage on a successful one.",
		UsingHigherLvl + "The damage reduction and Force damage from this spell both increase by 1d6 for every spell slot level above 4.",
	],
};
SpellsList["blade of disaster"] = {
	name: "Blade of Disaster",
	classes: ["sorcerer", "warlock", "wizard"],
	source: [["FRHoF", 143]],
	level: 9,
	school: "Conj",
	time: "Bns",
	range: "60 ft",
	components: "V,S",
	duration: "Conc, 1 min",
	description: "Create weapon; 2 melee spell atks 10d6 Force dmg; crit on 18+; Bns to move 60 ft and do 2 atks",
	descriptionFull: [
		"You create a 3-foot-long blade-shaped planar rift that lasts for the duration. The rift appears within range in a space of your choice, and you can immediately make up to two melee spell attacks, each one against a creature or object within 5 feet of the rift. On a hit, the target takes 10d6 Force damage. This attack scores a Critical Hit if the number on the d20 is 18 or higher.",
		"As a Bonus Action on your later turns, you can move the rift up to 60 feet and repeat the two attacks against a creature or an object within 5 feet of it. You can direct the attacks at the same target or at different ones.",
		"The blade can harmlessly pass through any barrier, including ones created by spells like *Wall of Force*.",
	],
};
SpellsList["cacophonic shield"] = {
	name: "Cacophonic Shield",
	classes: ["bard", "sorcerer", "wizard"],
	source: [["FRHoF", 143]],
	level: 3,
	school: "Evoc",
	time: "Act",
	range: "S:10-ft rad",
	components: "V,S",
	duration: "Conc, 10 min",
	save: "Con",
	description: "Cast/enter/end any 3d6+1d6/SL Thunder dmg, Deaf; save half only; I " + (typePF ? "Thunder" : "Thndr") + " Res.; rngd atks Dis vs me",
	descriptionShorter: "Cast/enter/end 3d6+1d6/SL Thunder dmg, Deaf; save \xBD only; I " + (typePF ? "Thunder" : "Thndr") + " Res.; rngd Dis vs me",
	descriptionFull: [
		"Thunderous reverberations fill a 10-foot Emanation originating from you for the duration. Whenever the Emanation enters a creature's space and whenever a creature enters the Emanation or ends its turn there, the creature makes a Constitution saving throw. On a failed save, the creature takes 3d6 Thunder damage and has the Deafened condition until the start of your next turn. On a successful save, the creature takes half as much damage only. A creature makes this save only once per turn. When you cast this spell, you can designate creatures to be unaffected by it.",
		"In addition, you have Resistance to Thunder damage, and ranged attack rolls against you are made with Disadvantage.",
		UsingHigherLvl + "The damage increases by 1d6 for each spell slot level above 3.",
	],
};
SpellsList["conjure constructs"] = {
	name: "Conjure Constructs",
	classes: ["wizard"],
	source: [["FRHoF", 143]],
	reqLoS: true,
	level: 3,
	school: "Conj",
	time: "Act",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A brass cog",
	duration: "Conc, 10 min",
	description: "Medium spirit group; I move it 30 ft/rnd; at cast or Action: command it to target 1 crea/obj in 5 ft to:",
	descriptionFull: [
		"You conjure a group of intangible, orderly spirits that appear as a Medium group of modrons or other Constructs in an unoccupied space you can see within range. The spirits last for the duration. When you cast this spell and as a Magic action on subsequent turns, you can command the spirits to target one creature or object you can see within 5 feet of the spirits and create one of the following effects:",
		" \u2022 **Clockwork Force**. The target makes a Dexterity saving throw, taking 3d6 Force damage on a failed save or half as much damage on a successful one.",
		" \u2022 **Orderly Ward**. The target gains Temporary Hit Points equal to 1d6 plus your spellcasting ability modifier.",
		"When you move on your turn, you can also move the spirits up to 30 feet to an unoccupied space you can see.",
		UsingHigherLvl + "The damage and Temporary Hit Points both increase by 1d6 for each spell slot level above 3.",
	],
	dependencies: ["conjure constructs-1-effects"],
	withoutDependencies: {
		save: "Dex",
		description: "Cast/Act: 1 crea/obj in 1,5m 3d6 Force dmg (save \xBD), or 1d6+spell mod THP; move 9m/rnd; +d6/SL",
		descriptionShorter: "Act/cast: 1 in 5ft 3d6 Force dmg (save \xBD), or 1d6+spell mod THP; move 30ft/rnd; +d6/SL",
	},
};
SpellsList["conjure constructs-1-effects"] = {
	name: "Conj. Constructs: Effects",
	source: [["FRHoF", 143]],
	reqLoS: true,
	level: 3,
	school: "Conj",
	time: "Act",
	range: "5 ft",
	components: "option",
	duration: "Instantaneous",
	save: "Dex",
	description: "1 crea/obj; 3d6+1d6/SL Force dmg, save halves, -OR- gains 1d6+1d6/SL+spell ability mod Temp HP",
	descriptionFull: SpellsList["conjure constructs"].descriptionFull,
	dynamicDamageBonus: { multipleDmgMoments: true },
	firstCol: "\u27a5",
};
SpellsList["death armor"] = {
	name: "Death Armor",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 143]],
	level: 2,
	school: "Necro",
	time: "Act",
	range: "Touch",
	components: "V,S,M\u2020",
	compMaterial: "An onyx worth 50+ GP, which the spell consumes",
	duration: "1 h",
	description: "1 crea; Adv on Death Saves; 1/turn if hit in melee, 2d4 Necrotic dmg to attacker in 5 ft (50gp cons)",
	descriptionShorter: "Adv on Death Saves; 1/turn if hit in melee, 2d4 Necrotic dmg to atker in 5 ft (50gp cons)",
	descriptionFull: "For the duration, an inky aura surrounds one creature you touch. The target has Advantage on Death Saving Throws, and once per turn, when a creature within 5 feet of the target hits it with a melee attack roll, the attacker takes 2d4 Necrotic damage.",
};
SpellsList["deryan's helpful homunculi"] = {
	name: "Deryan's Helpful Homunculi",
	nameShort: "Deryan's Homunculi",
	classes: ["cleric", "wizard"],
	source: [["FRHoF", 143]],
	ritual: true,
	level: 2,
	school: "Conj",
	time: "Act",
	range: "Self",
	components: "V,S,M\u2020",
	compMaterial: "Powdered gemstones worth 100+ GP, which the spell consumes, and one set of Artisan's Tools with which you have proficiency",
	duration: "8 h",
	description: "Intangible spirits; prof in Arcana and Artisan's Tools set; halve crafting time by assisting (100gp cons)",
	descriptionFull: [
		"You summon a group of helpful spirits, which lasts for the duration. The spirits appear as homunculi or as another Construct of your choice but are intangible and invulnerable, and they are considered to have proficiency in the Arcana skill and with the set of Artisan's Tools used in the spell's casting.",
		"If you are crafting an item, the spirits function as a single assistant for your crafting, halving the crafting time.",
	],
};
SpellsList["dirge"] = {
	name: "Dirge",
	classes: ["bard", "cleric"],
	source: [["FRHoF", 144]],
	level: 6,
	school: "Ench",
	time: "Act",
	range: "S:60-ft rad",
	components: "V",
	duration: "Conc, 1 min",
	save: "Con",
	description: "Undesignated can't heal \x26 at cast/enter/end 3d10 Necrotic dmg \x26 Prone; save \xBD, not prone, \xBD Speed",
	descriptionShorter: "Any crea can't heal \x26 cast/enter/end 3d10 Necrotic dmg \x26 Prone; save \xBD, not prone, \xBD Spd",
	descriptionFull: [
		"Deathly power fills a 60-foot Emanation originating from you for the duration.",
		"When you cast this spell, you can designate creatures to be unaffected by it. Any other creature can't regain Hit Points while in the Emanation. Whenever the Emanation enters a creature's space and whenever a creature enters the Emanation or ends its turn there, the creature makes a Constitution saving throw. On a failed save, the creature takes 3d10 Necrotic damage and has the Prone condition. On a successful save, the creature takes half as much damage and its Speed is halved. A creature makes this save only once per turn.",
		"***Casting as a Circle Spell***. Casting this as a Circle spell requires a minimum of two secondary casters. If the spell is cast as a Circle spell, its duration becomes Concentration, up to 10 minutes.",
		"A creature that fails its save against the spell's effect also gains 1 Exhaustion level. While the creature has Exhaustion levels, finishing a Long Rest neither restores lost Hit Points nor reduces the creature's Exhaustion level.",
		"When the spell is cast, each secondary caster must expend a level 4+ spell slot; otherwise, the spell fails.",
	],
	circleSpell: ["dirge-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["dirge-1-circle spell"] = {
	name: "Dirge cast as Circle Spell",
	nameShort: "Dirge (circle)",
	source: [["FRHoF", 144]],
	level: 6,
	school: "Ench",
	time: "Act",
	range: "S:60-ft rad",
	components: "SS 4+",
	compMaterial: "Verbal and each secondary caster must expend a level 4+ spell slot",
	duration: "Conc, 10 min",
	description: "2+ extra casters use SS 4+; failed save also +1 Exhaustion level and LR restores no HP or Exhaustion",
	descriptionFull: [
		"This only applies when the *Dirge* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["dirge"].descriptionFull.slice(2)),
	firstCol: "\u27a5",
};
SpellsList["doomtide"] = {
	name: "Doomtide",
	classes: ["bard", "cleric", "warlock"],
	source: [["FRHoF", 144]],
	level: 4,
	school: "Conj",
	time: "Act",
	range: "120 ft",
	components: "V,S,M",
	compMaterial: "Soot and a dried eel",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "20ft rad Darkness 10ft/rnd; cast/enter/end 5d6 Psychic dmg \x26 -d6 saves till its next EoT; save \xBD only",
	descriptionShorter: "20ft rad Darkness 10ft/rnd; cast/enter/end 5d6 Psychic dmg, -d6 save till EoT; save \xBD only",
	descriptionFull: [
		"You create a 20-foot-radius Sphere of inky fog within range. The fog is magical Darkness and lasts for the duration or until a strong wind (such as the one created by the *Gust of Wind* spell) disperses it, ending the spell.",
		"Each creature in the Sphere when it appears makes a Wisdom saving throw. On a failed save, a creature takes 5d6 Psychic damage and subtracts 1d6 from its saving throws until the end of its next turn. On a successful save, a creature takes half as much damage only. A creature also makes this save when the Sphere moves into its space, when it enters the Sphere, or when it ends its turn inside the Sphere. A creature makes this save only once per turn.",
		"The Sphere moves 10 feet away from you at the start of each of your turns.",
		"***Casting as a Circle Spell***. Casting this as a Circle spell requires a minimum of five secondary casters. In addition to the spell's usual components, you must provide a special component (a string of three black pearls from Pandemonium), which the spell consumes. The spell's range increases to 1 mile, and its duration increases to until dispelled (no Concentration required). The spell ends early if any caster who participated in this casting contributes to another casting of *Doomtide* as a Circle spell.",
		"When the spell is cast, each secondary caster must expend a level 3+ spell slot; otherwise, the spell fails.",
	],
	circleSpell: ["doomtide-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["doomtide-1-circle spell"] = {
	name: "Doomtide cast as Circle Spell",
	nameShort: "Doomtide (circle)",
	source: [["FRHoF", 144]],
	level: 4,
	school: "Conj",
	time: "Act",
	range: "1 mile",
	components: "M\u2020SS3" + (typePF ? "" : "+"),
	compMaterial: "Verbal, Somatic, Material (soot and a dried eel), Material (a string of three black pearls from Pandemonium which the spell consumes), and each secondary caster must expend a level 3+ spell slot",
	duration: "Till dispelled",
	description: "5+ extra casters use SS 3+; ends if any caster casts again as circle spell (3 Pandemonium pearls cons)",
	descriptionFull: [
		"This only applies when the *Doomtide* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["doomtide"].descriptionFull.slice(3)),
	firstCol: "\u27a5",
};
SpellsList["elminster's effulgent spheres"] = {
	name: "Elminster's Effulgent Spheres",
	nameShort: "Elminster's Eff. Spheres",
	classes: ["druid", "sorcerer", "wizard"],
	source: [["FRHoF", 144]],
	level: 6,
	school: "Evoc",
	time: "Act",
	range: "Self",
	components: "V,S,M\u0192",
	compMaterial: "An opal worth 1,000 GP+",
	duration: "1 h",
	description: "6+1/SL spheres, each 1 React or Bns; elemental dmg is Acid, Cold, Fire, Lightning, or Thunder (1k gp)",
	descriptionFull: [
		"Six chromatic spheres orbit you for the duration.",
		"While the spheres are present, you can expend spheres to create the following effects:",
		" \u2022 **Absorb Energy**. When you take Acid, Cold, Fire, Lightning, or Thunder damage, you can take a Reaction to expend one sphere and give yourself Resistance to the triggering damage type until the start of your next turn.",
		" \u2022 **Energy Blast**. As a Bonus Action, you send one sphere hurtling toward a target within 120 feet of yourself. Make a ranged spell attack. On a hit, the target takes 3d6 Acid, Cold, Fire, Lightning, or Thunder damage (your choice). Regardless of whether you hit, the sphere is expended.",
		"The spell ends early if you have no more spheres remaining.",
		UsingHigherLvl + "The number of spheres increases by 1 for every spell slot level above 6.",
	],
	dependencies: ["elminster's effulgent spheres-1-effects"],
	withoutDependencies: {
		description: "6+1/SL spheres; React: Resist. Acid/Cold/Fire/Lightn./Thunder; Bns: spell atk 3d6 elem. dmg (1k gp)",
		descriptionShorter: "6+1/SL spheres; React: Resist. elem. dmg; Bns: 120-ft spell atk 3d6 elem. dmg (1k gp)",
		multipleDmgTypes: {
			dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
			inDescriptionAs: "elem\\.",
		},
	},
};
SpellsList["elminster's effulgent spheres-1-effects"] = {
	name: "Elminster's Effulgent Spheres: Effects",
	nameShort: "E's Eff. Spheres: Effects",
	source: [["FRHoF", 144]],
	level: 6,
	school: "Evoc",
	time: "Re/Bns",
	range: "Self/120 ft",
	components: "option",
	duration: "SoT/instant",
	description: "React after elemental dmg: Resistance till SoT; Bns: 120 ft spell attack for 3d6 elemental dmg",
	descriptionFull: SpellsList["elminster's effulgent spheres"].descriptionFull,
	multipleDmgTypes: {
		dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
		inDescriptionAs: "elemental|elem\\.",
	},
};
SpellsList["elminster's elusion"] = {
	name: "Elminster's Elusion",
	classes: ["wizard"],
	source: [["FRHoF", 144]],
	level: 2,
	school: "Abjur",
	time: "Bns",
	range: "Self",
	components: "V,S",
	duration: "Conc, 10 min",
	description: "I have Adv on saves vs spells and magical effects; no dmg instead of half on a successful save vs them",
	descriptionFull: "Arcane wards protect you against magic for the duration. You have Advantage on saving throws against spells and magical effects. Additionally, if you succeed on a saving throw against a spell or magical effect and would normally take half as much damage, you instead take no damage.",
};
SpellsList["holy star of mystra"] = {
	name: "Holy Star of Mystra",
	classes: ["cleric", "wizard"],
	source: [["FRHoF", 145]],
	level: 8,
	school: "Evoc",
	time: "Bns",
	range: "Self",
	components: "V,S",
	duration: "Conc, 1 min",
	description: "\xBE Cover; cast/Bns: 120 ft atk 4d10+spell mod Force/Rad. dmg; React if save vs 1-target lvl\u22647: reflect",
	descriptionShorter: "\xBE Cover; cast/Bns: 120ft atk 4d10+spell mod Force/Rad. dmg; React if save vs lvl\u22647: reflect",
	descriptionFull: [
		"You create a glowing mote of energy that hovers above you for the duration. The mote sheds Bright Light in a 5-foot radius and Dim Light for an additional 5 feet.",
		"When you cast this spell and as a Bonus Action on later turns, you can unleash a shining bolt from the mote, targeting one creature within 120 feet of yourself. Make a ranged spell attack. On a hit, the target takes Force or Radiant damage (your choice) equal to 4d10 plus your spellcasting ability modifier.",
		"In addition, while the mote is present, you have Three-Quarters Cover, and if you succeed on a saving throw against a spell of level 7 or lower that targeted only you and didn't create an area of effect, you can take a Reaction to deflect that spell back at the spell's caster; the caster makes a saving throw against that spell using that caster's own spell save DC.",
	],
	dynamicDamageBonus: {
		multipleDmgTypes: {
			dmgTypes: ["force", "radiant"],
			inDescriptionAs: "Force/Rad\\.",
		},
	},
};
SpellsList["laeral's silver lance"] = {
	name: "Laeral's Silver Lance",
	classes: ["cleric", "sorcerer", "wizard"],
	source: [["FRHoF", 145]],
	level: 3,
	school: "Evoc",
	time: "Act",
	range: "S:120-ft line",
	components: "V,S,M\u0192",
	compMaterial: "A silver pin worth 250+ GP",
	duration: "Instantaneous",
	save: "Str",
	description: "120-ft long, 5-ft wide Line chosen crea 3d10+1d10/SL Force dmg \x26 Prone; save half only (250gp)",
	descriptionShorter: "5-ft wide Line chosen crea 3d10+1d10/SL Force dmg \x26 Prone; save half only (250gp)",
	descriptionFull: [
		"Silver energy bursts out from you in a 120-foot-long, 5-foot-wide Line. Each creature of your choice in the Line makes a Strength saving throw. On a failed save, a creature takes 3d10 Force damage and has the Prone condition. On a successful save, a creature takes half as much damage only.",
		UsingHigherLvl + "The damage increases by 1d10 for every spell slot level above 3.",
	],
};
SpellsList["simbul's synostodweomer"] = {
	name: "Simbul's Synostodweomer",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 145]],
	level: 7,
	school: "Trans",
	time: "Act",
	range: "Touch",
	components: "V,S",
	duration: "1 h",
	description: "1 crea; when it casts with spell slot, it can expend slot level or less HD to heal roll+my spell mod HP",
	descriptionFull: "You imbue one creature you touch with magical healing energy for the duration. Whenever the target casts a spell using a spell slot, the target can immediately roll a number of unexpended Hit Point Dice equal to the spell slot's level and regain Hit Points equal to the roll's total plus your spellcasting ability modifier; those dice are then expended.",
};
SpellsList["songal's elemental suffusion"] = {
	name: "Songal's Elemental Suffusion",
	nameShort: "Songal's Elem. Suffusion",
	classes: ["druid", "sorcerer", "wizard"],
	source: [["FRHoF", 145]],
	level: 5,
	school: "Trans",
	time: "Act",
	range: "Self",
	components: "V,S,M\u0192",
	compMaterial: "A pearl worth 100+ GP",
	duration: "Conc, 1 min",
	save: "Dex",
	description: "Resist. 1 elem. type; Fly 30 ft, hover; cast/SoT 15-ft rad 2d6 elem. dmg \x26 Prone, save half only (100gp)",
	descriptionShorter: "Resist. 1 elem.; Fly 30 ft; cast/SoT 15-ft rad 2d6 elem. dmg \x26 Prone, save \xBD only (100gp)",
	descriptionFull: [
		"You imbue yourself with the elemental power of genies. You gain the following benefits until the spell ends:",
		" \u2022 **Elemental Immunity**. When you cast this spell, choose one of the following damage types: Acid, Cold, Fire, Lightning, or Thunder. You have Resistance to the chosen damage type.",
		" \u2022 **Elemental Pulse**. When you cast this spell and at the start of each of your subsequent turns, you release a burst of elemental energy in a 15-foot Emanation originating from yourself. Each creature of your choice in that area makes a Dexterity saving throw. On a failed save, a creature takes 2d6 Acid, Cold, Fire, Lightning, or Thunder damage (your choice) and has the Prone condition. On a successful save, a creature takes half as much damage only.",
		" \u2022 **Flight**. You gain a Fly Speed of 30 feet and can hover.",
		"***Casting as a Circle Spell***. If the spell is cast as a Circle spell, its casting time increases to 1 minute, and its duration increases to Concentration, up to 10 minutes. For each secondary caster who participates in the casting, you can choose one additional creature, to a maximum of nine additional creatures. The chosen creatures also gain the benefits of the spell for its duration.",
		"When the spell is cast, each secondary caster must expend a level 2+ spell slot; otherwise, the spell fails.",
	],
	dynamicDamageBonus: {
		multipleDmgTypes: {
			dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
			inDescriptionAs: "elem\\.",
		},
	},
	circleSpell: ["songal's elemental suffusion-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["songal's elemental suffusion-1-circle spell"] = {
	name: "Songal's Elemental Suffusion cast as Circle Spell",
	nameShort: "S's Elem Suffusion (circle)",
	source: [["FRHoF", 145]],
	level: 5,
	school: "Trans",
	time: "1 min",
	range: "Self",
	components: "SS 2+",
	compMaterial: "Verbal, Somatic, Material (a pearl worth 100+ GP), and each secondary caster must expend a level 2+ spell slot",
	duration: "Conc, 10 min",
	description: "Effects me + 1 crea per extra caster, who use SS 2+; elem. is Acid, Cold, Fire, Lightning, or Thunder",
	descriptionFull: [
		"This only applies when the *Songal's Elemental Suffusion* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["songal's elemental suffusion"].descriptionFull.slice(4)),
	firstCol: "\u27a5",
};
SpellsList["spellfire flare"] = {
	name: "Spellfire Flare",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 146]],
	level: 1,
	school: "Evoc",
	time: "Act",
	range: "60 ft",
	components: "V,S",
	duration: "Instantaneous",
	description: "1+1/SL spell attack for each 2d10 Radiant damage; ignores 1/2 and 3/4 Cover; 1 target per attack",
	descriptionFull: [
		"You unleash a blast of brilliant fire. Make a ranged spell attack against a target within range; a target gains no benefit from Half Cover or Three-Quarters Cover for this attack roll. On a hit, the target takes 2d10 Radiant damage.",
		UsingHigherLvl + "You create an additional blast for each spell slot level above 1. You can direct the blasts at the same target or at different ones. Make a separate attack roll for each blast.",
	],
	dynamicDamageBonus: { multipleDmgMoments: true },
};
SpellsList["spellfire storm"] = {
	name: "Spellfire Storm",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 146]],
	level: 4,
	school: "Evoc",
	time: "Act",
	range: "60 ft",
	components: "V,S",
	duration: "Conc, 1 min",
	save: "Con",
	description: "20-ft rad/high Cyl. cast/enter/end 4d10+1d10/SL Radiant dmg, save \xBD; cast in: save or fails, keep SS",
	descriptionShorter: "20-ft rad/high Cyl. cast/enter/end 4d10+1d10/SL Radiant dmg, save \xBD; cast in: save or fail",
	descriptionFull: [
		"You conjure a pillar of spellfire in a 20-foot-radius, 20-foot-high Cylinder centered on a point within range. The area of the Cylinder is Bright Light, and each creature in it when it appears makes a Constitution saving throw, taking 4d10 Radiant damage on a failed save or half as much damage on a successful one. A creature also makes this save when it enters the spell's area for the first time on a turn or ends its turn there. A creature makes this save only once per turn.",
		"In addition, whenever a creature in the Cylinder casts a spell, that creature makes a Constitution saving throw. On a failed save, the spell dissipates with no effect, and the action, Bonus Action, or Reaction used to cast it is wasted. If that spell was cast with a spell slot, the slot isn't expended.",
		"When you cast this spell, you can designate creatures to be unaffected by it.",
		UsingHigherLvl + "The damage increases by 1d10 for every spell slot level above 4.",
		"***Casting as a Circle Spell***. In addition to the spell's usual components, you must provide a special component (a blue star sapphire worth 25,000+ GP), which the spell consumes. The spell's range increases to 1 mile, and it no longer requires Concentration. When the spell is cast, each secondary caster must expend a level 3+ spell slot; otherwise, the spell fails.",
		"The number of secondary casters determines the spell's area of effect and duration, as shown in the table below. The spell ends early if any caster who participated in this casting contributes to another casting of *Spellfire Storm* as a Circle spell.",
		[
			["Secondary"],
			["**Casters**", "**Area of Effect**", "", "", "", "**Duration**"],
			["1-3", "40-foot-radius, 40-foot-high Cylinder", "1 Hour"],
			["4-6", "60-foot-radius, 60-foot-high Cylinder", "8 Hours"],
			["7+", "100-foot-radius, 100-foot-high Cylinder", "24 Hours"],
		],
	],
	circleSpell: ["spellfire storm-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["spellfire storm-1-circle spell"] = {
	name: "Spellfire Storm cast as Circle Spell",
	nameShort: "Spellfire Storm (circle)",
	source: [["FRHoF", 146]],
	level: 4,
	school: "Evoc",
	time: "Act",
	range: "1 mile",
	components: "M\u2020SS3" + (typePF ? "" : "+"),
	compMaterial: "Verbal, Somatic, Material (a blue star sapphire worth 25,000+ GP which the spell consumes), and each secondary caster must expend a level 3+ spell slot",
	duration: "1/8/24 h",
	description: "1/4/7 extra casters use SS 3+ to up duration \x26 Cylinder size to 1:40 ft, 2:60 ft, 7:100 ft (25k gp cons)",
	descriptionFull: [
		"This only applies when the *Spellfire Storm* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["spellfire storm"].descriptionFull.slice(4)),
	firstCol: "\u27a5",
};
SpellsList["sylune's viper"] = {
	name: "Sylun\xE9's Viper",
	classes: ["druid", "wizard"],
	source: [["FRHoF", 147]],
	level: 3,
	school: "Conj",
	time: "Bns",
	range: "Self",
	components: "V,S,M",
	compMaterial: "A snake fang",
	duration: "1 h",
	description: "15+5/SL THP, while: Climb spd; Act: 50 ft atk 1d6+1d6/SL Force dmg, Poisoned, Incap. till my SoT",
	descriptionShorter: "15+5/SL THP; Climb spd; Act: 50ft atk 1d6+1d6/SL Force dmg, Poisoned, Incap. till my SoT",
	descriptionFull: [
		"A shimmering, spectral snake encircles your body for the duration. You gain 15 Temporary Hit Points; the spell ends early if you have no Temporary Hit Points left.",
		"While the spell is active, you gain the following benefits:",
		" \u2022 **Climbing**. You gain a Climb Speed equal to your Speed.",
		" \u2022 **Venomous Bite**. As a Magic action, you can make a ranged spell attack using the snake against one creature within 50 feet. On a hit, the target takes 1d6 Force damage and has the Poisoned condition until the start of your next turn. While Poisoned, the target has the Incapacitated condition.",
		UsingHigherLvl + "For each spell slot level above 3, the number of Temporary Hit Points you gain from this spell increases by 5, and the damage of Venomous Bite increases by 1d6.",
	],
};
SpellsList["wardaway"] = {
	name: "Wardaway",
	classes: ["bard", "cleric", "paladin", "wizard"],
	source: [["FRHoF", 147]],
	level: 1,
	school: "Abjur",
	time: "Act",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A miniature clay hand",
	duration: "Instantaneous",
	save: "Con",
	description: "1 living crea 2d4+2d4/SL Force damage, half Speed, and either Act or Bns next turn; save half only",
	descriptionFull: [
		"You hurl a disorienting magical force toward one creature within range. The target makes a Constitution saving throw; Constructs and Undead automatically succeed on this save.",
		"On a failed save, the target takes 2d4 Force damage, its Speed is halved until the start of your next turn, and on its next turn, it can take only an action or a Bonus Action (but not both). On a successful save, the target takes half as much damage only.",
		UsingHigherLvl + "The damage increases by 2d4 for every spell slot level above 1.",
	],
};

// Optional features to show Circle Spell versions
RunFunctionAtEnd(function () { // NOG TESTEN
	var circleSpells = {};
	for (var spell in SpellsList) {
		if (SpellsList[spell].circleSpell) {
			circleSpells[spell] = {
				dependencies: SpellsList[spell].circleSpell,
				changes: "Added the Circle Spell version on the next line.",
			}
		}
	}
	var makeOptionalClassFeatureBase = function (sClass, iLevel) {
		var sKey = "optional_" + iLevel;
		if (!ClassList[sClass].features[sKey]) {
			ClassList[sClass].features[sKey] = {
				extraname: "Optional level " + iLevel + " " + ClassList[sClass].name + " features",
				minlevel: iLevel,
				extrachoices: [],
			}
		}
		return ClassList[sClass].features[sKey];
	};
	["bard", "cleric", "druid", "sorcerer", "wizard", "warlock"].forEach(function (sClass) {
		var baseFeature = makeOptionalClassFeatureBase(sClass, 1);
		var extraFeature = {
			name: "Show Special Circle Spells",
			source: [["FRHoF", 139]],
			extraname: "Optional " + ClassList[sClass].name + " 1",
			description: desc("Spells with special Circle Spell rules get those added as an extra line on the spell sheet."),
			spellChanges: circleSpells,
		};
		AddFeatureChoice(baseFeature, true, "Add spell sheet line for spells with special Circle Spell rules", extraFeature);
	});
});

// Tools
ToolsList["bandore"] = {
	infoname: "Bandore [65 gp]",
	name: "Bandore",
	amount: "",
	weight: 3,
	type: "musical instrument",
	source: [["FRHoF", 132]],
};
ToolsList["cittern"] = {
	infoname: "Cittern [65 gp]",
	name: "Cittern",
	amount: "",
	weight: 2,
	type: "musical instrument",
	source: [["FRHoF", 132]],
};
ToolsList["yarting"] = {
	infoname: "Yarting [40 gp]",
	name: "Yarting",
	amount: "",
	weight: 2,
	type: "musical instrument",
	source: [["FRHoF", 132]],
};

// Adventuring Gear
GearList["bright fungal cloak"] = {
	infoname: "Bright Fungal Cloak [25 gp]",
	name: "Bright fungal cloak",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};
GearList["desert clothing"] = {
	infoname: "Desert Clothing [10 gp]",
	name: "Desert clothing",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};
GearList["devil mask"] = {
	infoname: "Devil Mask [25 gp]",
	name: "Devil mask",
	amount: "",
	weight: "",
	source: [["FRHoF", 132]],
};
GearList["garb of light and shadow"] = {
	infoname: "Garb of Light and Shadow [50 gp]",
	name: "Garb of light and shadow",
	amount: "",
	weight: 6,
	source: [["FRHoF", 132]],
};
GearList["genie robe"] = {
	infoname: "Genie Robe [50 gp]",
	name: "Genie robe",
	amount: "",
	weight: 6,
	source: [["FRHoF", 132]],
};
GearList["locking spellbook"] = {
	infoname: "Locking Spellbook [35 gp]",
	name: "Locking spellbook",
	amount: "",
	weight: 3,
	source: [["FRHoF", 132]],
};
GearList["monster camouflage"] = {
	infoname: "Monster Camouflage [50 gp]",
	name: "Monster camouflage",
	amount: "",
	weight: 6,
	source: [["FRHoF", 132]],
};
GearList["warm fungal clothing"] = {
	infoname: "Warm Fungal Clothing [15 gp]",
	name: "Warm fungal clothing",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};
GearList["winter camouflage"] = {
	infoname: "Winter Camouflage [50 gp]",
	name: "Winter camouflage",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};

// Magic Items
MagicItemsList["adventurer's ring"] = {
	name: "Adventurer's Ring",
	source: [["FRHoF", 132]],
	type: "Ring",
	rarity: "Common",
	description: "While the cover on this ring is open, the ring produces a flame that creates no heat and consumes no fuel. It sheds Bright Light in a 20-ft radius and Dim Light for an additional 20 ft. As a Bonus Action, I can close the cover, smothering the flame, or open it again.",
	descriptionFull: "While the cover on this ring is open, the ring produces a flame that creates no heat and consumes no fuel. It sheds Bright Light in a 20-foot radius and Dim Light for an additional 20 feet. As a Bonus Action, you can close the cover, smothering the flame, or open it again.",
	action: [["bonus action", " (open/close)"]],
};
MagicItemsList["thayan spell tattoo"] = {
	name: "Thayan Spell Tattoo",
	source: [["FRHoF", 176]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	attunement: true,
	description: "A tattoo holds a level 1-3 spell. While it's on my body, I always have the spell prepared and can cast it with spell slots using my spellcasting ability (or DC 13 and +5 to hit if I have none). I can also cast it once without a spell slot or components, after which the tattoo vanishes. It also vanishes if my Attunement to it ends.",
	descriptionFull: [
		"This magical tattoo contains the essence of a level 1-3 spell chosen by the tattoo's creator. While the tattoo is on your body, you always have the associated spell prepared, and you can cast the spell using any spell slots you have of the appropriate level. If you have the Spellcasting or Pact Magic feature, the spell uses your spellcasting ability; otherwise, if the spell requires a saving throw or an attack roll, the spell save DC is 13 and the attack bonus is +5. If your Attunement to the tattoo ends, the tattoo vanishes.",
		"You can also cast the spell once without a spell slot and spell components. Once the spell is cast in this way, the tattoo vanishes.",
		"***Inking Thayan Spell Tattoos***. The Thayan art of magical tattooing is highly guarded by its practitioners, and thus, *Thayan Spell Tattoos* can't be crafted like other magic items. To learn how to ink *Thayan Spell Tattoos*, you must have a Renown Score of 50+ with the Red Wizards.",
		"To ink a *Thayan Spell Tattoo*, you must have proficiency in the Arcana skill and with Calligrapher's Supplies and have the spell prepared each day of the inking. You must also have at hand any Material components required by the spell; if the spell consumes its Material components, they are consumed when you complete the tattoo. Inking a *Thayan Spell Tattoo* takes the same amount of time and money as scribing a *Spell Scroll* of an equivalent level.",
	],
	spellFirstColTitle: "Us", // used
	fixedDC: 13,
	allowUpCasting: true,
	spellcastingBonus: [{
		name: "level 1-3 spell",
		level: [1, 3],
		psionic: false,
		firstCol: "checkbox",
		times: 20,
	}],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				if (spName !== "thayan spell tattoo") return;
				// Manually set the spellcasting ability, either class, or fixed DC 13
				var oSpell = CurrentSpells[spName];
				delete oSpell.fixedDC_becauseAbi0;
				var isCaster = isSpellcaster("class");
				oSpell.ability = isCaster ? "class" : 0;
				oSpell.fixedDC = isCaster ? undefined : 13;
				oSpell.allowUpCasting = isCaster ? true : false;
				oSpell.abilityToUse = getSpellcastingAbility(spName);
				oSpell.bonus[spName][0].firstCol = isCaster ? "markedbox" : "checkbox";
			},
		],
	},
};

// Define the source, Forgotten Realms: Adventures in Faerûn
SourceList["FRAiF"] = {
	name: "Forgotten Realms: Adventures in Faer\xFBn",
	abbreviation: "FRAiF",
	group: "Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	url: "https://marketplace.dndbeyond.com/BB-ForgottenRealms-25/D4714000",
	date: "2025/11/11",
};

// Magic Items
MagicItemsList["harper pin"] = {
	name: "Harper Pin",
	source: [["FRAiF", 244]],
	type: "Wondrous Item",
	attunement: true,
	description: "Select one of the choices.",
	descriptionFull: [
		"When you attune to this pin, choose a Harper persona (see the *Forgotten Realms Player's Guide* for examples), including an alignment and a creature type. While wearing this pin, you register as that persona when targeted by magic to determine your creature type, alignment, or location.",
		"The type of pin determines its rarity and effects.",
		"***Silver Harper Pin***. When you attune to this pin, you can devise a general line of thought of 25 words or fewer. While you wear this pin, a creature that reads your thoughts detects your preprogrammed line of thought instead. A creature that takes the Study action while reading your thoughts makes a DC 13 Intelligence (Investigation) check. On a successful check, it becomes aware that the detected thoughts are preprogrammed.",
		"***Golden Harper Pin***. While wearing this pin, you can cast the *Nondetection* spell on yourself. The duration of this spell is permanent until you disable the effect (no action required), you remove the pin, or you are no longer attuned to the pin.",
	],
	choices: ["Silver Harper Pin (Uncommon)", "Golden Harper Pin (Rare)"],
	"silver harper pin (uncommon)": {
		name: "Silver Harper Pin",
		sortname: "Harper Pin, Silver",
		rarity: "Uncommon",
		description: "On attuning" + (typePF ? "" : " to this pin") + ", I pick a Harper persona (see Notes), alignment, creature type, and " + (typePF ? "preprogrammed" : "a general line of") + " thought of up to 25 words. While I wear it, magic detects me as this persona, alignment, and creature type. Mind readers detect " + (typePF ? "that" : "the preprogrammed") + " thought, but can notice if they take a Study action and a DC 13 " + (typePF ? "Int" : "Intelligence") + " (Investigation) check.",
	},
	"golden harper pin (rare)": {
		name: "Golden Harper Pin",
		sortname: "Harper Pin, Golden",
		rarity: "Rare",
		description: "On attuning to this pin, I pick a Harper persona (see Notes), alignment, and creature type. While I wear it, magic detects me as this persona, creature type, and alignment. I can use it to cast *Nondetection* on myself, which is permanent until I end it (no action), remove the pin, or I'm no longer attuned to the pin.",
		spellcastingBonus: [{
			name: "At will",
			spells: ["nondetection"],
			selection: ["nondetection"],
			firstCol: "atwill",
		}],
		spellChanges: {
			"nondetection": {
				range: "Self",
				duration: "Till dispelled",
				description: "I am hidden from all divination magic; Ends if pin is removed, attunement stops, or I want it (no Act)",
				changes: "With the *Golden Harper Pin*, I can only cast the spell on myself and it lasts until I end it (no action required), remove the pin, or am no longer attuned to it.",
			},
		},
		toNotesPage: [{
			name: "Harper Personas",
			source: [["FRHoF", 160]],
			origin: "",
			note: [
				"Harpers are masters of disguise and improvisation. The best Harpers develop a repertoire of false identities—called personas—to assume at a moment's notice. Veteran Harpers sometimes teach these personas to fellow Harpers or allies. Much in the way a knight might pass on their precious sword or shield to a squire, a Harper might bequeath the tale and attire of a persona to a less experienced Harper.",
				"Harper personas share tropes or fall into recognizable archetypes. When allies recognize a persona, they realize it's a Harper and play along. When a persona becomes too well known, Harpers retire the character and develop a new one.",
				"A character with a Disguise Kit can assume a Harper persona by succeeding on a DC 10 Charisma check to apply makeup. When I learn a persona in this way, I can roll on the Harper Personas table to randomly determine what persona I learn.",
				[
					["1d8", "Persona"],
					["1", "Rusty Riba, a rowdy smith with a folksy accent, filthy fingernails, and a quick temper"],
					["2", "Father Temino, a morose priest of Amaunator, Helm, Chauntea, or another well-known deity, who offers somber counsel in a monotone"],
					["3", "Pippi Toobs, a talented but overeager busker, whose performances include whistling, sleight of hand, and foot juggling"],
					["4", "Aargus, a humorless patriarch who's always complaining about his seven good-for-nothing kids who ran off to become adventurers"],
					["5", "Aunt Cecilia, a silent sage, friend of animals, and inveterate winker, who's never without a bag of birdseed"],
					["6", "Johann Overbridge, a scatterbrained rookie guard in ill-fitting armor who never has his papers in order"],
					["7", "Vincent, a young thrill seeker and shameless heartbreaker with a fresh black eye and a cocky grin"],
					["8", "Liza Lily, a flower seller with worried expression and a chronic cough, who looks even more pathetic than her wilted posies"],
				],
			],
		}],
	},
};
{/* Still To Finish
FRAiF_MechanicalWonder = [
	"A *Mechanical Wonder* is a semi-autonomous object imbued with magical power. *Mechanical Wonders* vary greatly in size and form depending on their function.",
	"A *Mechanical Wonder* is a dormant object until activated. To activate a *Mechanical Wonder*, you must wind the wonder with a handheld key unique to that wonder. It takes 1 minute to wind a *Mechanical Wonder*. While you wind it, you must take the Utilize action each turn.",
	"Once wound, a *Mechanical Wonder* remains activated for the duration specified in the wonder's description.",
];
MagicItemsList["mechanical wonder"] = {
	name: "Mechanical Wonder",
	source: [["FRAiF", 245]],
	type: "Wondrous Item",
	rarity: "Varies",
	description: "Select one of the choices.",
	descriptionFull: FRAiF_MechanicalWonder,
	choices: ["Mechanical Wonder (Domestic)", "Mechanical Wonder (Flying)", "Mechanical Wonder (Gyrocopter)", "Mechanical Wonder (Mobility)"],
	"mechanical wonder (domestic)": {
		name: "Mechanical Wonder (Domestic)",
		rarity: "Uncommon",
		description: typePF ? "Once wound with its key (1 min, Utilize action each turn), it operates for 10 days. It is my ally, acts right after me on my Initiative, and obeys my verbal commands (no action). Without commands, it Dodges and avoids danger. It is destroyed at 0 HP. See Companion page." : "This bipedal wonder helps with household duties. Once wound with its key (1 min, Utilize action each turn), it operates for 10 days. It is my ally, shares my Initiative, takes its turn right after mine, and obeys my verbal commands (no action required). Without commands, it takes the Dodge action and avoids danger. It is destroyed at 0 HP. See Companion page.",
		descriptionFull: FRAiF_MechanicalWonder.concat([
			"***Domestic Wonder (Uncommon)***. This bipedal wonder is designed to assist with household duties. It vaguely resembles whatever species its creator used as inspiration. An activated domestic wonder uses the **Domestic Wonder** stat block. The wonder is an ally to you and your allies. In combat, the wonder shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger. The domestic wonder is destroyed if it drops to 0 Hit Points.",
		]),
		creatureOptions: [{
			name: "Domestic Wonder",
			nameThis: "wonder",
			source: [["FRAiF", 245]],
			size: 3,
			type: "Construct",
			alignment: "Unaligned",
			ac: 9,
			hp: 5,
			hd: [1, 8],
			speed: "30 ft",
			scores: [13, 8, 13, 3, 8, 1],
			passivePerception: 9,
			challengeRating: "0",
			proficiencyBonus: 2,
			attacksAction: 0,
			attacks: [],
			traits: [{
				name: "Mechanical Determination",
				description: "If damage reduces the [THIS] to 0 Hit Points, it makes a Constitution saving throw with a DC of 5 plus the damage taken unless the damage is Lightning or from a Critical Hit. On a successful save, the [THIS] drops to 1 Hit Point instead.",
			}, {
				name: "Wind-Up Operation",
				description: "The [THIS] has the Unconscious condition until another creature winds it with the [THIS]'s unique key for 1 minute. Once wound, the [THIS] operates for 10 days or until a creature touches the [THIS] with its key as a Utilize action to deactivate it, after which the [THIS] has the Unconscious condition until it is wound again.",
			}],
		}],
	},
	"mechanical wonder (flying)": {
		name: "Mechanical Wonder (Flying)",
		rarity: "Common",
		description: typePF ? "Once wound with its key (1 min, Utilize action each turn), it operates for 24 h. It is my ally, acts right after me on my Initiative, and obeys my verbal commands (no action). Without commands, it Dodges and avoids danger. It is destroyed at 0 HP. See Companion page." : "Once wound with its key (1 min, Utilize action each turn), this flying wonder operates for 24 hours. It is my ally, shares my Initiative, takes its turn right after mine, and obeys my verbal commands (no action required). Without commands, it takes the Dodge action and avoids danger. It is destroyed at 0 HP. See Companion page.",
		descriptionFull: FRAiF_MechanicalWonder.concat([
			"An activated flying wonder uses the **Flying Wonder** stat block. The wonder is an ally to you and your allies. In combat, the wonder shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger. The flying wonder is destroyed if it drops to 0 Hit Points.",
		]),
		creatureOptions: [{
			name: "Flying Wonder",
			nameThis: "wonder",
			source: [["FRAiF", 246]],
			size: 5,
			type: "Construct",
			alignment: "Unaligned",
			ac: 12,
			hp: 2,
			hd: [1, 4],
			speed: "5 ft, Fly 30 ft",
			scores: [2, 15, 10, 3, 10, 1],
			immunities: "Poison; Exhaustion, Poisoned",
			senses: "Blindsight 60 ft",
			passivePerception: 10,
			languages: "Understands Common but can't speak",
			challengeRating: "0",
			proficiencyBonus: 2,
			attacksAction: 0,
			attacks: [],
			traits: [{
				name: "Increased Carrying Capacity",
				description: "The [THIS] can carry up to 100 pounds.",
			}, {
				name: "Wind-Up Operation",
				description: "The [THIS] has the Unconscious condition until another creature winds it with the [THIS]'s unique key for 1 minute. Once wound, the [THIS] operates for 24 hours or until a creature touches the [THIS] with its key as a Utilize action to deactivate it, after which the [THIS] has the Unconscious condition until it is wound again.",
			}],
			actions: [{
				name: "Chime",
				description: "As a Bonus Action, the [THIS] chirps a merry, metronomic tune. The [THIS] chooses one ally that it can see within 60 feet. Until the start of the [THIS]'s next turn, the target has Advantage on the next ability check it makes with a Musical Instrument or Tinker's Tools.",
			}, {
				name: "Sprint",
				description: "As a Bonus Action, the [THIS] takes the Dash action.",
			}],
		}],
	},
	"mechanical wonder (gyrocopter)": {
		name: "Mechanical Wonder (Gyrocopter)",
		rarity: "Rare",
		description: "Once wound with its key (1 min, Utilize action each turn), this Huge vehicle is active for 8 h, needs 1 pilot, has AC 14, HP 50, Speed 5 ft, Fly 20 ft, and deactivates over 2,000 lb cargo. A rider can Utilize to attach to/detach from 1 of 8 cords to leap and glide 5 ft per 1 ft descent, within 500 ft.",
		descriptionFull: FRAiF_MechanicalWonder.slice(0,1).concat([
			"This wagon-sized vehicle is made of brassy metal and has a spiral-shaped propeller atop it. Its midsection is open on two sides. Once wound, the gyrocopter wonder remains active for 8 hours. While active, the gyrocopter can be used as a vehicle; it requires one pilot.",
			"The gyrocopter wonder is a Huge object that weighs 500 pounds and has the following statistics: AC 14, HP 50, Speed 5 ft., and Fly Speed 20 ft. The gyrocopter can bear up to 2,000 pounds of cargo; if it bears any more than this, it deactivates.",
			"Eight spectral cords are mounted to the inside of the cargo bay. A creature riding in the gyrocopter wonder can take a Utilize action to attach itself to or detach itself from one of these cords. A creature attached to a cord can leap from the gyrocopter wonder and glide, moving up to 5 feet horizontally for every 1 foot it descends in the air. If a creature attached to a cord is ever more than 500 feet away from the gyrocopter, the cord immediately disappears and returns to the wonder.",
		]),
		weight: 500,
		action: [["action", " (attach/detach cord)"]],
	},
	"mechanical wonder (mobility)": {
		name: "Mechanical Wonder (Mobility)",
		source: [["FRAiF", 246]],
		rarity: "Common",
		description: "Once wound with its key (1 min, Utilize action each turn), this metal shell worn on my back or flank becomes a personal transport device for 24 hours. While active, my Speed increases to 30 ft and other creatures can't remove it from me unless I allow it.",
		descriptionFull: FRAiF_MechanicalWonder.slice(0,1).concat([
			"While inactive, the mobility wonder resembles a metal turtle shell with straps. It is designed to be worn on your back or flank, depending on your anatomy. Once wound, the mobility wonder transforms into a personal transport device and remains active for 24 hours. While active, the mobility wonder increases your Speed to 30 feet. Other creatures can't remove your mobility wonder from you unless you allow it.",
		]),
		speed: { walk: { spd: "fixed 30", enc: "fixed 20" } },
	},
	allowDuplicates: true,
};
*/}
MagicItemsList["tome of the dragon"] = {
	name: "Tome of the Dragon",
	source: [["FRAiF", 247]],
	type: "Wondrous Item",
	rarity: "Legendary",
	description: "Usable by a Dragon or spellcaster with two level 5 slots. With an adult or ancient dragon (alive or dead) and 80,000 GP worth of supplies, I can conduct a 180-day ritual (divided by participants) to turn it into a **Dracolich**. The tome then explodes, dealing each participant 12d6 Necrotic damage." + (typePF ? "" : " If I'm a Dragon, the cost and time are halved."),
	descriptionFull: [
		"This heavy tome is bound in dragonhide and reinforced with thick bands of cold iron. The original copies were made by wyrmspeakers of the Cult of the Dragon and bear that cult's symbol on their cover. The *Tome of the Dragon* contains the secret ritual to transform a dragon or a dead dragon's body into a dracolich.",
		"To decipher and use the *Tome of the Dragon*, you must be either a spellcaster with at least two level 5 spell slots or a Dragon. A single assistant (or more, at the DM's discretion) can help you conduct the ritual, so long as that assistant also meets the requirements to use the tome.",
		"To create a dracolich using a *Tome of the Dragon*, you must have continuous access to the body of an adult or ancient dragon (either living or dead), as well as 80,000 GP worth of supplies (which includes a gem that will serve as the anchor for the dracolich's spirit). While you have the necessary materials, you must conduct a ritual that lasts 180 days divided by the number of creatures conducting the ritual. During the ritual, you and any assistants must work without interruption, resting no more than 8 hours per day. If you are a Dragon, the cost of supplies and the ritual's duration are halved.",
		"When the ritual is complete, the tome explodes with violet light, dealing 12d6 Necrotic damage to you and each assistant. If this damage reduces a creature to 0 Hit Points, the creature is killed and immediately reanimates as a **Zombie** under the DM's control.",
		"At the end of the ritual, the target transforms into a **Dracolich**. If the ritual's target was a living dragon, that dragon dies instantly, and its spirit is transferred to the gem supplied for the ritual. If the target was a dead dragon's body, the body reanimates, and the gem is inhabited by an evil dragon spirit from the Outer Planes. The dracolich is under no obligation toward its creators and acts according to its nature.",
	],
};
MagicItemsList["windskiff"] = {
	name: "Windskiff",
	source: [["FRAiF", 247], ["FRHoF", 133]],
	type: "Wondrous Item",
	rarity: "Rare",
	description: "This jewelry has 3 charges" + (typePF ? "," : " and") + " regains all at dawn. As a Magic action while holding it, I can expend 1 charge to turn it into a Medium sail" + (typePF ? "" : "-powered") + " vehicle (AC 12, HP 30, Speed 40 ft) for 1 " + (typePF ? "h" : "hour") + " or until I use its command word. It hovers inches above any surface and glides 5 ft" + (typePF ? "" : " horizontally") + " per 1 ft descent. It and its riders take no falling " + (typePF ? "dmg." : "damage."),
	descriptionFull: [
		"*If you want to travel between the Moonshaes, you won't be able to on foot, by horse, or by cart. You'll need to sail. And while you could simply hire a boat, where's the fun in that?*",
		"This small piece of jewelry has 3 charges and regains all expended charges daily at dawn. While you are holding it, you can take a Magic action to expend 1 charge, which causes the jewelry to transform into a sail-powered personal vehicle. The vehicle is roughly the size and shape of a household door with a 10-foot-tall sail extending from one side. After 1 hour or until you use the item's command word (no action required), the transformation ends and the *Windskiff* reverts to its jewelry form.",
		"In vehicle form, a *Windskiff* is a Medium object with the following statistics: AC 12, HP 30, and Speed 40 ft. The *Windskiff* hovers a few inches above whatever surface it's on and can glide; it moves 5 feet horizontally for every 1 foot it descends in the air. A *Windskiff* and its riders take no damage from falling.",
	],
	usages: 3,
	recovery: "Dawn",
	additional: "regains 3",
	action: [["action", " (transform)"]],
};

// pub_20251209_EFA.js
// This file adds material from Eberron: Forge of the Artificer to MPMB's Character Record Sheet for 5.5e

// Define the source
SourceList["EFA"] = {
	name: "Eberron: Forge of the Artificer",
	abbreviation: "EFA",
	group: "Campaign Sourcebooks",
	campaignSetting: "Eberron",
	url: "https://marketplace.dndbeyond.com/category/5147000",
	date: "2025/12/09",
};

// Classes
var EFA_artificer = {
	cantrips: levels.map(function (n) { return n < 10 ? 2 : n < 14 ? 3 : 4; }),
	spells: [2, 3, 4, 5, 6, 6, 7, 7, 9, 9, 10, 10, 11, 11, 12, 12, 14, 14, 15, 15],
	plansKnown: levels.map(function (n) {
		return n < 2 ? 0 : n < 6 ? 4 : n < 10 ? 5 : n < 14 ? 6 : n < 18 ? 7 : 8;
	}),
}
ClassList["artificer"] = {
	regExpSearch: /artificer/i,
	name: "Artificer",
	source: [["EFA", 7]],
	primaryAbility: "Intelligence",
	prereqs: "Intelligence 13",
	die: 8,
	improvements: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5],
	saves: ["Con", "Int"],
	skillstxt: {
		primary: "Choose 2: Arcana, History, Investigation, Medicine, Nature, Perception, or Sleight of Hand.",
		secondary: "Choose 1: Arcana, History, Investigation, Medicine, Nature, Perception, or Sleight of Hand.",
	},
	toolProfs: {
		primary: [["Thieves' Tools", "Dex"], "Tinker's Tools", ["An Artisan's Tools", 1]],
		secondary: ["Tinker's Tools"],
	},
	armorProfs: {
		primary: [true, true, false, true],
		secondary: [true, true, false, true],
	},
	weaponProfs: {
		primary: [true, false],
	},
	startingEquipment: [{
		gold: 16,
		pack: "dungeoneer",
		equipleft: [
			["Thieves' tools", "", 1],
			["Tinker's tools", "", 10],
		],
		equipright: [
			["Studded leather armor", "", 13],
			["Dagger", "", 1],
		],
		equip1stPage: {
			armor: "Studded Leather",
			weapons: ["Dagger"],
		},
	}, {
		gold: 150,
	}],
	subclasses: ["Artificer Subclass", []],
	subclassGainedLevel: 3,
	abilitySave: 4,
	spellcastingFactor: 2,
	spellcastingKnown: {
		cantrips: EFA_artificer.cantrips,
		spells: "list",
		prepared: EFA_artificer.spells,
		cantripsPrepare: true,
	},
	spellcastingFactorRoundupMulti: true,
	features: {
		"_spellcasting": {
			name: "Spellcasting",
			source: [["EFA", 7]],
			minlevel: 1,
			description: desc("I can cast Artificer cantrips/spells, using Intelligence as my spellcasting ability. I must use Thieves' Tools or a set of Artisan's Tools I'm proficient with as a Spellcasting Focus for every Artificer spell/cantrip. After a Long Rest, I can change all my prepared spells and 1 cantrip."),
			descriptionFull: [
				"You have learned how to channel magical energy through objects. See the *Player's Handbook* for the rules on spellcasting. The information below details how you use those rules with Artificer spells, which appear in the Artificer spell list later in the class's description.",
				"***Tools Required***. You produce your Artificer spells through tools. You can use Thieves' Tools, Tinker's Tools, or another kind of Artisan's Tools with which you have proficiency as a Spellcasting Focus, and you must have one of those focuses in hand when you cast an Artificer spell (meaning the spell has an *M* component when you cast it).",
				"***Cantrips***. You know two Artificer cantrips of your choice. *Acid Splash* and *Prestidigitation* are recommended.",
				"Whenever you finish a Long Rest, you can replace one of your cantrips from this feature with another Artificer cantrip of your choice.",
				"When you reach Artificer levels 10 and 14, you learn another Artificer cantrip of your choice, as shown in the Cantrips column of the Artificer Features table.",
				"***Spell Slots***. The Artificer Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
				"***Prepared Spells of Level 1+***. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Artificer spells. *Cure Wounds* and *Grease* are recommended.",
				"The number of spells on your list increases as you gain Artificer levels, as shown in the Prepared Spells column of the Artificer Features table. Whenever that number increases, choose additional Artificer spells until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 5 Artificer, your list of prepared spells can include six Artificer spells of levels 1 and 2 in any combination.",
				"If another Artificer feature gives you spells that you always have prepared, those don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Artificer spells for you.",
				"***Changing Your Prepared Spells***. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with other Artificer spells for which you have spell slots.",
				"***Spellcasting Ability***. Intelligence is your spellcasting ability for your Artificer spells.",
			],
			additional: levels.map(function (n, idx) {
				var cantrips = EFA_artificer.cantrips[idx];
				var spells = EFA_artificer.spells[idx];
				return cantrips + " cantrips known \x26 " + spells + " spells to prepare";
			}),
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer" || spellObj.compMaterial !== SpellsList[spellKey].compMaterial || !classes.known.artificer) return;
						var artLvl = classes.known.artificer.level;
						var artSub = classes.known.artificer.subclass;
						var extraFocus = "";
						var magicItemFocus = "or a Wand or Weapon I created with Replicate Magic Item";
						if (artLvl >= 3 && artSub) {
							switch (artSub) {
								case "artificer-armorer":
									extraFocus = "my Arcane Armor, ";
									break;
								case "artificer-artillerist":
									extraFocus = artLvl >= 5 ? "my Arcane Firearm, " : "";
									break;
								case "artificer-battle smith":
									extraFocus = "a Weapon, ";
									magicItemFocus = magicItemFocus.replace(" or Weapon", "");
									break;
							}
						}
						spellObj.compMaterial = (spellObj.compMaterial ? spellObj.compMaterial + ".\n\nAlso a" : "A") + "lways requires my Artificer Spellcasting Focus: Thieves' Tools, a set of Artisan's Tools, " + extraFocus + magicItemFocus + ". I need to be proficient with the item to use it as a Spellcasting Focus.";
						if (GetFeatureChoice("classes", "artificer", "_spellcasting", true).indexOf("don't change component column on spell sheet") !== -1) {
							// do nothing if set to do so
						} else if (!spellObj.components) {
							spellObj.components = "M\u0192";
						} else if (spellObj.components.indexOf("M") === -1) {
							spellObj.components += ",M\u0192";
						} else if (/M([^\u0192\u2020]|$)/.test(spellObj.components)) {
							spellObj.components = spellObj.components.replace("M", "M\u0192");
						}
						return true;
					},
					"My Artificer spells always require me to use a Spellcasting Focus: Thieves' Tools, Tinker's Tools, Artisan's Tools I'm proficient with, or a Wand or Weapon I created with Replicate Magic Item.",
				],
			},
			extrachoices: ["Don't change component column on spell sheet"],
			extraname: "Artificer Spellcasting",
			"don't change component column on spell sheet": {
				name: "[Meta] Don't alter spell sheets",
				source: [["EFA", 7]],
				description: desc("The automation will not add M\u0192 to each Artificer spell on the generated spell sheets."),
			},
		},
		"tinker's magic": {
			name: "Tinker's Magic",
			source: [["EFA", 8]],
			minlevel: 1,
			description: levels.map(function (n) {
				return n >= 20 ? " (see third page)" : desc("I know *Mending*. As a Magic action, I can create an item with Tinker's Tools, see third page.");
			}),
			descriptionFull: [
				"You know the *Mending* cantrip.",
				"As a Magic action while holding Tinker's Tools, you can create one item in an unoccupied space within 5 feet of yourself, choosing the item from the following list:",
				[
					[],
					["Ball Bearings",    "Flask",      "", "Pouch"],
					["Basket",       "", "Grappling Hook", "Rope"],
					["Bedroll",      "", "Hunting Trap  ", "Sack"],
					["Bell",         "", "Jug",        "", "Shovel"],
					["Blanket",      "", "Lamp",       "", "Spikes, Iron"],
					["Block and Tackle", "Manacles",   "", "String"],
					["Bottle, Glass  ",  "Net",        "", "Tinderbox"],
					["Bucket",       "", "Oil",        "", "Torch"],
					["Caltrops",     "", "Paper",      "", "Vial"],
					["Candle",       "", "Parchment"],
					["Crowbar",      "", "Pole"],
				],
				"See the rules for the item in the *Player's Handbook*. The item lasts until you finish a Long Rest, at which point it vanishes.",
				"You can use this feature a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			usages: !typePF ? "Intelligence modifier per " : levels.map(function (n) {
				return "Intelligence " + (n >= 20 ? "mod" : "modifier") + " per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			action: [["action", ""]],
			spellcastingBonus: [{
				name: "Tinker's Magic",
				spells: ["mending"],
				selection: ["mending"],
			}],
			"tinker's magic rules": {
				name: "Tinker's Magic",
				source: [["EFA", 8]],
				extraname: "Artificer 1",
				description: desc([
					"As a Magic action while holding Tinker's Tools, I can create one item in an empty space within 5 ft from the list below. It lasts until I finish a Long Rest. I also know the *Mending* cantrip.",
					[
						[],
						["  Ball Bearings",    "Caltrops",   "", "Manacles",   "", "Sack"],
						["  Basket",       "", "Candle",     "", "Net",        "", "Shovel"],
						["  Bedroll",      "", "Crowbar",    "", "Oil",        "", "Spikes, Iron"],
						["  Bell",         "", "Flask",      "", "Paper",      "", "String"],
						["  Blanket",      "", "Grappling Hook", "Parchment",  "", "Tinderbox"],
						["  Block and Tackle", "Hunting Trap  ", "Pole",       "", "Torch"],
						["  Bottle, Glass  ",  "Jug",        "", "Pouch",      "", "Vial"],
						["  Bucket",       "", "Lamp",       "", "Rope"],
					],
				]),
				additional: "Intelligence modifier per Long Rest",
			},
			autoSelectExtrachoices: [{ extrachoice: "tinker's magic rules" }],
		},
		"replicate magic item": {
			name: "Replicate Magic Item",
			source: [["EFA", 8]],
			minlevel: 2,
			description: levels.map(function (n) {
				return n >= 20 ? " (see third page)" : desc('Use "Choose Feature" to select plans. Whenever I gain an Artificer level, I can replace 1 plan.');
			}),
			descriptionFull: [
				"You have learned arcane plans that you use to make magic items.",
				"***Plans Known***. When you gain this feature, choose four plans to learn from the Magic Item Plans (Artificer Level 2+) table (see the *Dungeon Master's Guide* for the items' descriptions). *Bag of Holding*, *Cap of Water Breathing*, *Sending Stones*, and *Wand of the War Mage* are recommended. Whenever you gain an Artificer level, you can replace one of the plans you know with a new plan for which you qualify.",
				"You learn another plan of your choice when you reach certain Artificer levels, as shown in the Plans Known column of the Artificer Features table. When you choose a plan to learn, you choose it from any Magic Item Plans table for which you qualify; your qualification is based on your Artificer level.",
				"***Creating an Item***. When you finish a Long Rest, you can create one or two different magic items if you have Tinker's Tools in hand. Each item is based on one of the plans you know for this feature.",
				"If a created item requires Attunement, you can attune yourself to it the instant you create it. If you decide to attune to the item later, you must do so using the normal process for Attunement.",
				"When you reach certain Artificer levels specified in the Magic Items column of the Artificer Features table, the number of magic items you can create at the end of a Long Rest increases. Each item you create must be based on a different plan you know.",
				"You can't have more magic items from this feature than the number shown in the Magic Items column of the Artificer Features table for your level. If you try to exceed your maximum number of magic items for this feature, the oldest item vanishes, and then the new item appears.",
				"***Duration***. A magic item created by this feature functions as the normal magic item, except its magic isn't permanent; when you die, the magic item vanishes after 1d4 days. If you replace a plan you know with a new plan, any magic item created with the replaced plan immediately vanishes.",
				"If an item that you created with this feature is a container, such as a *Bag of Holding*, and it vanishes, its contents harmlessly appear in and around its space.",
				"***Spellcasting Focus***. You can use any Wand or Weapon created by this feature as a Spellcasting Focus in lieu of using a set of Artisan's Tools.",
				"\n#Magic Item Plans (Artificer Level 2+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Alchemy Jug*", "No"],
					["*Bag of Holding*", "No"],
					["*Cap of Water Breathing*", "No"],
					["Common magic item that isn't a Potion, a Scroll, or cursed\xB9", "Varies"],
					["*Goggles of Night*", "No"],
					["*Manifold Tool*", "Yes"],
					["*Repeating Shot*", "Yes"],
					["*Returning Weapon*", "No"],
					["*Rope of Climbing*", "No"],
					["*Sending Stones*", "No"],
					["*Shield, +1*", "No"],
					["*Wand of Magic Detection*", "No"],
					["*Wand of Secrets*", "No"],
					["*Wand of the War Mage, +1*", "Yes"],
					["*Weapon, +1*", "No"],
					["*Wraps of Unarmed Power, +1*", "No"],
				],
				"\xB9 You can learn this option multiple times and must select a different item each time; each item selected counts as a different plan.",
				"\n#Magic Item Plans (Artificer Level 6+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Armor, +1*", "No"],
					["*Boots of Elvenkind*", "No"],
					["*Boots of the Winding Path*", "Yes"],
					["*Cloak of Elvenkind*", "Yes"],
					["*Cloak of the Manta Ray*", "Yes"],
					["*Dazzling Weapon*", "Yes"],
					["*Eyes of Charming*", "Yes"],
					["*Eyes of Minute Seeing*", "No"],
					["*Gloves of Thievery*", "No"],
					["*Helm of Awareness*", "No"],
					["*Lantern of Revealing*", "No"],
					["*Mind Sharpener*", "Yes"],
					["*Necklace of Adaptation*", "Yes"],
					["*Pipes of Haunting*", "No"],
					["*Repulsion Shield*", "No"],
					["*Ring of Swimming*", "No"],
					["*Ring of Water Walking*", "No"],
					["*Sentinel Shield*", "No"],
					["*Spell-Refueling Ring*", "Yes"],
					["*Wand of Magic Missiles*", "No"],
					["*Wand of Web*", "Yes"],
					["*Weapon of Warning*", "Yes"],
				],
				"\n#Magic Item Plans (Artificer Level 10+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Armor of Resistance*", "Yes"],
					["*Dagger of Venom*", "No"],
					["*Elven Chain*", "No"],
					["*Ring of Feather Falling*", "Yes"],
					["*Ring of Jumping*", "Yes"],
					["*Ring of Mind Shielding*", "Yes"],
					["*Shield, +2*", "No"],
					["Uncommon Wondrous Item that isn't cursed\xB9", "Varies"],
					["*Wand of the War Mage, +2*", "Yes"],
					["*Weapon, +2*", "No"],
					["*Wraps of Unarmed Power, +2*", "No"],
				],
				"\xB9 You can learn this option multiple times and must select a different item each time; each item selected counts as a different plan.",
				"\n#Magic Item Plans (Artificer Level 14+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Armor, +2*", "No"],
					["*Arrow-Catching Shield*", "Yes"],
					["*Flame Tongue*", "Yes"],
					["Rare Wondrous Item that isn't cursed\xB9", "Varies"],
					["*Ring of Free Action*", "Yes"],
					["*Ring of Protection*", "Yes"],
					["*Ring of the Ram*", "Yes"],
				],
				"\xB9 You can learn this option multiple times and must select a different item each time; each item selected counts as a different plan.",
			],
			additional: levels.map(function (n, idx) {
				if (n < 2) return "";
				var plansKnown = EFA_artificer.plansKnown[idx];
				var maxItems = plansKnown - 2;
				var txt = n < 20 ? [" plans known; max ", " active items"] :
					[" plans; max ", " items"];
				return plansKnown + txt[0] + maxItems + txt[1];
			}),
			extraname: "Magic Item Plan",
			extrachoices: [], // filled with the magic item plans by the RunFunctionAtEnd below the class
			extraTimes: EFA_artificer.plansKnown,
			"replicate magic item rules": {
				name: "Replicate Magic Item",
				extraname: "Artificer 2",
				source: [["EFA", 8]],
				description: levels.map(function (n, idx) {
					var plansKnown = EFA_artificer.plansKnown[idx];
					var maxItems = plansKnown - 2;
					var txt = [
						"When I finish a Long Rest, I can use Tinker's Tools to create **" + maxItems + " different magic items** from the **" + plansKnown + " plans** I know. If I exceed the max, the oldest vanishes. I can attune to an item as I create it.",
						"Items vanish 1d4 days after I die or instantly if I replace its plan. The contents of a vanishing container appear harmlessly. I can use a Wand or Weapon I created as a Spellcasting Focus.",
					];
					return desc(txt);
				}),
				additional: levels.map(function (n, idx) {
					if (n < 2) return "";
					var plansKnown = EFA_artificer.plansKnown[idx];
					var maxItems = plansKnown - 2;
					return plansKnown + " plans known; max " + maxItems + " active items";
				}),
			},
			autoSelectExtrachoices: [{ extrachoice: "replicate magic item rules" }],
		},
		"subclassfeature3": {
			name: "Artificer Subclass",
			source: [["EFA", 10]],
			minlevel: 3,
			description: desc('Choose an Artificer Subclass using the "Class" button/bookmark or type its name into the "Class" field.'),
			descriptionFull: "You gain an Artificer subclass of your choice. The Alchemist, Armorer, Artillerist, Battle Smith, and Cartographer subclasses are detailed after this class's description. A subclass is a specialization that grants you features at certain Artificer levels. For the rest of your career, you gain each of your subclass's features that are of your Artificer level or lower.",
		},
		"magic item tinker": {
			name: "Magic Item Tinker",
			source: [["EFA", 10]],
			minlevel: 6,
			description: " [Replicate Magic Item touched within 5 ft]" + desc([
				" \u2022 ***Charge***. As a Bonus Action, I can use a spell slot to recharge the item, 1 charge" + (typePF ? " per " : "/") + "slot level.",
				" \u2022 ***Drain (1/LR)***. As a Bonus Action, I can have the item vanish to gain a spell slot; level 1 slot if Common, level 2 if Uncommon or Rare. This slot vanishes when I finish a Long Rest.",
				" \u2022 ***Transmute (1/LR)***. As a Magic action, I can change the item into another plan I know.",
			]),
			descriptionFull: [
				"Your Replicate Magic Item feature gains the following options.",
				"***Charge Magic Item***. As a Bonus Action, you can touch a magic item within 5 feet of yourself that you created with Replicate Magic Item and that uses charges. You expend a level 1+ spell slot and recharge the item. The number of charges the item regains is equal to the level of spell slot expended.",
				"***Drain Magic Item***. As a Bonus Action, you can touch a magic item within 5 feet of yourself that you created with Replicate Magic Item and cause the item to vanish, converting its magical energy into a spell slot. The slot is level 1 if the item is Common or level 2 if the item is Uncommon or Rare. Once you use this feature, you can't do so again until you finish a Long Rest. Any spell slot you create with this feature vanishes when you finish a Long Rest.",
				"***Transmute Magic Item***. As a Magic action, you can touch one magic item within 5 feet of yourself that you created with Replicate Magic Item and transform it into a different magic item. The resulting item must be based on a magic item plan you know. Once you use this feature, you can't do so again until you finish a Long Rest.",
			],
			action: [
				["bonus action", "Charge Magic Item"],
				["bonus action", "Drain Magic Item"],
				["action", "Transmute Magic Item"],
			],
			extraLimitedFeatures: [{
				name: "Drain Magic Item",
				usages: 1,
				recovery: "Long Rest",
			}, {
				name: "Transmute Magic Item",
				usages: 1,
				recovery: "Long Rest",
			}],
		},
		"flash of genius": { // includes Advanced Artifice and Soul of Artifice
			name: "Flash of Genius",
			source: [["EFA", 10]],
			minlevel: 7,
			description: levels.map(function (n) {
				var save = n < 20 || typePF ? "saving throw" : "save";
				var can = n < 14 ? " can" : "";
				var intMod = n < 20 ? "Intelligence modifier" : "Int mod";
				var theRoll = n < 20 ? "the roll." : "it."
				var txt = "As a Reaction when I or a creature I" + can + " see within 30 ft fails a " + save + " or ability check, I can add my " + intMod + " (min +1) to " + theRoll;
				if (n >= 20) {
					var shortRest = typePF ? "Short Rest" : "SR";
					txt += " After a " + shortRest + ", I regain 1 use or all if attuned to a magic item.";
				} else if (n >= 14) {
					txt += " I regain one use after a Short Rest.";
				}
				return desc(txt);
			}),
			descriptionFull: [
				"When you or a creature you can see within 30 feet of you fails an ability check or a saving throw, you can take a Reaction to add a bonus to the roll, potentially causing it to succeed. The bonus equals your Intelligence modifier (minimum of +1).",
				"You can take this Reaction a number of times equal to your Intelligence modifier (minimum of once). You regain all expended uses when you finish a Long Rest.",
			],
			usages: levels.map(function (n) {
				return (n < 14 && typePF) || (n < 20 && !typePF) ? "Intelligence modifier per " : "Int mod per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: !typePF ? "Long Rest" : levels.map(function (n) {
				return n < 20 ? "Long Rest" : "LR";
			}),
			additional: levels.map(function (n) {
				return n < 14 ? "" : n < 20 ? "regain 1/SR" : "SR: regain 1/all if attuned";
			}),
			action: [["reaction", ""]],
		},
		"magic item adept": { // includes Advanced Artifice and Magic Item Master
			name: "Magic Item Adept",
			source: [["EFA", 10]],
			minlevel: 10,
			description: levels.map(function (n) {
				var attunedItems = n < 10 ? 3 : n < 14 ? 4 : n < 18 ? 5 : 6;
				return " [I can attune to up to **" + attunedItems + "** magic items]";
			}),
			descriptionFull: "You can now attune to up to four magic items at once.",
		},
		"spell-storing item": {
			name: "Spell-Storing Item",
			source: [["EFA", 11]],
			minlevel: 11,
			description: desc([
				"When I finish a Long Rest, I can touch a Simple or Martial weapon or my Spellcasting Focus to store in it a level 1-3 Artificer spell that has a casting time of an action and consumes no Material component; I needn't have it prepared. The spell vanishes if I do this again.",
				"As a Magic action while holding the object, a creature can produce the spell's effect from it, using my spellcasting ability. If the spell requires Concentration, the creature must do so.",
			]),
			descriptionFull: [
				"Whenever you finish a Long Rest, you can touch one Simple or Martial weapon or one item that you can use as a Spellcasting Focus, and you store a spell in it, choosing a level 1, 2, or 3 Artificer spell that has a casting time of an action and doesn't require a Material component that is consumed by the spell (you needn't have the spell prepared).",
				"While holding the object, a creature can take a Magic action to produce the spell's effect from it, using your spellcasting ability modifier. If the spell requires Concentration, the creature must concentrate. Once a creature has used the object to produce the spell's effect, the object can't be used this way again until the start of the creature's next turn.",
				"The spell stays in the object until it's been used a number of times equal to twice your Intelligence modifier (minimum of twice) or until you use this feature again to store a spell in an object.",
			],
			additional: "cast stored spell",
			usages: "2\xD7 Int mod per ",
			usagescalc: "event.value = Math.max(2, Number(What('Int Mod')) * 2);",
			recovery: typePF ? "LR" : "Long Rest",
		},
		/*
		"advanced artifice": {
			name: "Advanced Artifice",
			source: [["EFA", 11]],
			minlevel: 14,
			descriptionFull: [
				"You gain the following benefits.",
				"***Magic Item Savant***. You can now attune to up to five magic items at once.",
				"***Refreshed Genius***. When you finish a Short Rest, you regain one expended use of your Flash of Genius feature.",
			],
		},
		"magic item master": {
			name: "Magic Item Master",
			source: [["EFA", 11]],
			minlevel: 18,
			descriptionFull: "You can now attune to up to six magic items at once.",
		},
		*/
		"soul of artifice": {
			name: "Soul of Artifice",
			source: [["EFA", 11]],
			minlevel: 20,
			description: " [also improves Flash of Genius]" + desc(
				"When I'm reduced to 0 HP but not killed outright, I can disintegrate Uncommon and Rare items I created with Replicate Magic Item to instead have 20 HP per disintegrated item."
			),
			descriptionFull: [
				"You have developed a mystical connection to your magic items, which you can draw on for aid. You gain the following benefits.",
				"***Cheat Death***. If you're reduced to 0 Hit Points but not killed outright, you can disintegrate any number of Uncommon or Rare magic items created by your Replicate Magic Item feature. If you do so, your Hit Points instead change to a number equal to 20 times the number of magic items disintegrated.",
				"***Magical Guidance***. When you finish a Short Rest, you regain all expended uses of your Flash of Genius if you have Attunement to at least one magic item.",
			],
		},
	},
};
// Add the Magic Item Plans tables as options of Replicate Magic Item (after the 2014 TCoE Infuse Item pattern)
RunFunctionAtEnd(function () {
	var theObj = ClassList.artificer.features["replicate magic item"];
	var addPlan = function (sKey, iLvl, sChoice, sSubmenu) {
		var oMI = MagicItemsList[sKey];
		if (!oMI) return;
		if (sChoice) {
			if (!oMI[sChoice]) return;
			oMI = {
				name: oMI[sChoice].name ? oMI[sChoice].name : oMI.name + " [" + sChoice.capitalize() + "]",
				source: oMI[sChoice].source ? oMI[sChoice].source : oMI.source,
				attunement: oMI[sChoice].attunement !== undefined ? oMI[sChoice].attunement : oMI.attunement,
			};
		}
		var sPlanLC = oMI.name.toLowerCase();
		if (theObj[sPlanLC]) return;
		theObj[sPlanLC] = {
			name: oMI.name,
			description: "",
			source: oMI.source,
			minlevel: iLvl > 2 ? iLvl : undefined,
			magicitemsAdd: [oMI.name],
			additional: !oMI.attunement ? undefined : oMI.name.length > 40 ? undefined : oMI.name.length > 28 ? "attunement" : "requires attunement",
			submenu: sSubmenu ? sSubmenu + " [" + getLetterRange(oMI.name, ["A-F", "G-Q", "R-Z"]) + "]" : "Artificer level " + (" " + iLvl).slice(-2) + "+",
		};
		theObj.extrachoices.push(oMI.name);
	};
	// The named plans of the Magic Item Plans tables
	var aPlans = [
		// Artificer level 2+
		["alchemy jug", 2],
		["bag of holding", 2],
		["cap of water breathing", 2],
		["goggles of night", 2],
		["manifold tool", 2],
		["repeating shot", 2],
		["returning weapon", 2],
		["rope of climbing", 2],
		["sending stones", 2],
		["shield", 2, "+1 shield (uncommon)"],
		["wand of magic detection", 2],
		["wand of secrets", 2],
		["wand of the war mage", 2, "+1 wand of the war mage (uncommon)"],
		["weapon", 2, "+1 weapon (uncommon)"],
		["wraps of unarmed power", 2, "+1 wraps of unarmed power (uncommon)"],
		// Artificer level 6+
		["armor", 6, "+1 armor (rare)"],
		["boots of elvenkind", 6],
		["boots of the winding path", 6],
		["cloak of elvenkind", 6],
		["cloak of the manta ray", 6],
		["dazzling weapon", 6],
		["eyes of charming", 6],
		["eyes of minute seeing", 6],
		["gloves of thievery", 6],
		["helm of awareness", 6],
		["lantern of revealing", 6],
		["mind sharpener", 6],
		["necklace of adaptation", 6],
		["pipes of haunting", 6],
		["repulsion shield", 6],
		["ring of swimming", 6],
		["ring of water walking", 6],
		["sentinel shield", 6],
		["spell-refueling ring", 6],
		["wand of magic missiles", 6],
		["wand of web", 6],
		["weapon of warning", 6],
		// Artificer level 10+
		["armor of resistance", 10],
		["dagger of venom", 10],
		["elven chain", 10],
		["ring of feather falling", 10],
		["ring of jumping", 10],
		["ring of mind shielding", 10],
		["shield", 10, "+2 shield (rare)"],
		["wand of the war mage", 10, "+2 wand of the war mage (rare)"],
		["weapon", 10, "+2 weapon (rare)"],
		["wraps of unarmed power", 10, "+2 wraps of unarmed power (rare)"],
		// Artificer level 14+
		["armor", 14, "+2 armor (very rare)"],
		["arrow-catching shield", 14],
		["flame tongue", 14],
		["ring of free action", 14],
		["ring of protection", 14],
		["ring of the ram", 14],
	];
	for (var i = 0; i < aPlans.length; i++) {
		addPlan(aPlans[i][0], aPlans[i][1], aPlans[i][2]);
	}
	// The generic plans: a Common magic item that isn't a Potion, a Scroll, or cursed (level 2), an Uncommon Wondrous Item that isn't cursed (level 10), and a Rare Wondrous Item that isn't cursed (level 14)
	var aGeneric = [
		[/\bcommon\b/i, 2, false, "Artificer level  2+, Common items"],
		[/\buncommon\b/i, 10, true, "Artificer level 10+, Uncommon Wondrous Items"],
		[/^(?!.*very)(?=.*rare).*$/i, 14, true, "Artificer level 14+, Rare Wondrous Items"],
	];
	var testMI = function (oMI, oParent, aGen) {
		var sType = oMI.type ? oMI.type : oParent.type;
		var sRarity = oMI.rarity ? oMI.rarity : oParent.rarity;
		if (!sType || !sRarity || !aGen[0].test(sRarity) || oMI.cursed || oParent.cursed) return false;
		return aGen[2] ? /wondrous/i.test(sType) : !/potion|scroll/i.test(sType);
	};
	for (var mi in MagicItemsList) {
		var aMI = MagicItemsList[mi];
		for (var g = 0; g < aGeneric.length; g++) {
			if (!aMI.rarity && aMI.choices) {
				// only look at the choices if the main object has no rarity (i.e. the choices have different rarities)
				for (var c = 0; c < aMI.choices.length; c++) {
					var choiceNmLC = aMI.choices[c].toLowerCase();
					if (aMI[choiceNmLC] && testMI(aMI[choiceNmLC], aMI, aGeneric[g])) {
						addPlan(mi, aGeneric[g][1], choiceNmLC, aGeneric[g][3]);
					}
				}
			} else if (testMI(aMI, aMI, aGeneric[g])) {
				addPlan(mi, aGeneric[g][1], false, aGeneric[g][3]);
			}
		}
	}
});

// Subclasses
AddSubClass("artificer", "alchemist", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*alchemist).*$/i,
	subname: "Alchemist",
	source: [["EFA", 12]],
	fullname: "Alchemist",
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 12]],
			minlevel: 3,
			description: " [crafting potions takes me half the time]" + desc("Alchemist's Supplies and Herbalism Kit proficiency (other Artisan's Tools if already prof" + (typePF ? "icient" : "") + ")."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Tool Proficiency***. You gain proficiency with Alchemist's Supplies and the Herbalism Kit. If you already have one of these proficiencies, you gain proficiency with one other type of Artisan's Tools of your choice (or with two other types if you have both).",
				"***Potion Crafting***. When you brew a potion using the crafting rules in the *Dungeon Master's Guide*, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["healing word", "ray of sickness", "flaming sphere", "melf's acid arrow", "gaseous form", "mass healing word", "death ward", "vitriolic sphere", "cloudkill", "raise dead"],
			toolProfs: ["Alchemist's Supplies", "Herbalism Kit"],
		},
		/*
		"subclassfeature3.1": {
			name: "Alchemist Spells",
			source: [["EFA", 13]],
			minlevel: 3,
			descriptionFull: [
				"When you reach an Artificer level specified in the Alchemist Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Healing Word*, *Ray of Sickness*"],
					["5", "*Flaming Sphere*, *Melf's Acid Arrow*"],
					["9", "*Gaseous Form*, *Mass Healing Word*"],
					["13", "*Death Ward*, *Vitriolic Sphere*"],
					["17", "*Cloudkill*, *Raise Dead*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Experimental Elixir",
			source: [["EFA", 13]],
			minlevel: 3,
			description: levels.map(function (n) {
				var elixers = n < 5 ? 2 : n < 9 ? 3 : n < 15 ? 4 : 5;
				var i = n < 9 ? 0 : n < 15 ? 1 : 2;
				var d8s = [2, 3, 4][i];
				var speed = [10, 15, 20][i];
				var time3 = ["10 min", "1 hour", "8 hours"][i];
				var time4 = ["1 min", "10 min", "1 hour"][i];
				var fly = [10, 20, 30][i];
				var txt = [
					"After a Long Rest, I can create **" + elixers + "** random elixirs. As a Magic action, I can use a spell slot to create 1 chosen elixir. Both ways require holding Alchemist's Supplies. Elixirs last until I finish a " + (typePF ? "Long Rest" : "LR") + ". As a Bonus Action, a creature can drink one or give it to another within 5 ft.",
					[
						"", // no table header
						[
							"   **1 Healing**. Heals " + d8s + "d8 + my Int mod HP.",
							"**4 Boldness**. +1d4 to " + (typePF ? "attacks/saves" : "atk/save") + " for " + time4 + ".",
						],
						[
							"   **2 Swiftness**. +" + speed + " ft Speed for 1 hour.",
							"**5 Flight**. " + fly + " ft Fly Speed for 10 min.",
						],
						[
							"   **3 Resilience**. +1 AC for " + time3 + ".",
							"", // extra tab needed
							"**6**. I choose one of the other effects.",
						],
					],
				];
				return txt;
			}),
			descriptionFull: [
				"Whenever you finish a Long Rest while holding Alchemist's Supplies, you can use that tool to magically produce two elixirs. For each elixir, roll on the Experimental Elixir table for the elixir's effect, which is triggered when someone drinks the elixir. The elixir appears in a vial, and the vial vanishes when the elixir is drunk or poured out. If any elixir remains when you finish a Long Rest, the elixir and its vial vanish.",
				"***Drinking an Elixir***. As a Bonus Action, a creature can drink the elixir or administer it to another creature within 5 feet of itself.",
				"***Creating Additional Elixirs***. As a Magic action while holding Alchemist's Supplies, you can expend one spell slot to create another elixir. When you do so, you choose its effect from the Experimental Elixir table rather than rolling.",
				"When you reach certain Artificer levels, you can make an additional elixir at the end of each Long Rest: a total of three at level 5, four at level 9, and five at level 15.",
				[
					["1d6", "Effect"],
					["1", "**Healing**. The drinker regains a number of Hit Points equal to 2d8 plus your Intelligence modifier. The number of Hit Points restored increases by 1d8 when you reach Artificer levels 9 (3d8) and 15 (4d8)."],
					["2", "**Swiftness**. The drinker's Speed increases by 10 feet for 1 hour. This bonus increases when you reach Artificer levels 9 (15 feet) and 15 (20 feet)."],
					["3", "**Resilience**. The drinker gains a +1 bonus to AC for 10 minutes. The duration increases when you reach Artificer levels 9 (1 hour) and 15 (8 hours)."],
					["4", "**Boldness**. The drinker can roll 1d4 and add the number rolled to every attack roll and saving throw they make for the next minute. The duration increases when you reach Artificer levels 9 (10 minutes) and 15 (1 hour)."],
					["5", "**Flight**. The drinker gains a Fly Speed of 10 feet for 10 minutes. The Fly Speed increases when you reach Artificer levels 9 (20 feet) and 15 (30 feet)."],
					["6", "You determine the elixir's effect by choosing one of the other rows in this table."],
				],
			],
			action: [
				["bonus action", "Drink/Administer Elixir"],
				["action", " (create)"],
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : (n < 5 ? 2 : n < 9 ? 3 : n < 15 ? 4 : 5) + " elixirs per Long Rest";
			}),
			toNotesPage: [{
				name: "Experimental Elixir",
				origin: "Alchemist 3",
				useDescriptionFull: function (str) {
					return str.replace(/([\r\n])(\d\t)/g, "$1  $2");
				},
			}],
		},
		"subclassfeature5": {
			name: "Alchemical Savant",
			source: [["EFA", 14]],
			minlevel: 5,
			description: desc("When I cast a spell using Alchemist's Supplies as my Spellcasting Focus, I can add my Int mod (min +1) to one roll of it that restores HP or deals Acid, Fire, or Poison damage."),
			descriptionFull: "Whenever you cast a spell using your Alchemist's Supplies as the Spellcasting Focus, you gain a bonus to one roll of the spell. That roll must restore Hit Points or be a damage roll that deals Acid, Fire, or Poison damage. The bonus equals your Intelligence modifier (minimum bonus of +1).",
			calcChanges: {
				atkCalc: [
					function (fields, v, output) {
						if (v.thisWeapon[3] && /\bartificer\b/.test(v.thisWeapon[4]) && /acid|fire|poison/i.test(fields.Damage_Type)) {
							output.extraDmg += Math.max(Number(What("Int Mod")), 1);
						}
					},
					"Artificer spells that deal Acid, Fire, or Poison damage that I cast using Alchemist's Supplies as my Spellcasting Focus get my Intelligence modifier (min 1) added to one damage roll.",
				],
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer") return;
						var toAdd = Math.max(Number(What("Int Mod")), 1);
						if (genericSpellDmgEdit(spellKey, spellObj, "acid|fire|poison", toAdd, true, true) || genericSpellDmgEdit(spellKey, spellObj, "heal", toAdd, true, true)) {
							return true;
						}
					},
					"Artificer spells I cast using Alchemist's Supplies as my Spellcasting Focus get my Intelligence modifier (min 1) added to one roll that restores Hit Points or deals Acid, Fire, or Poison damage.",
				],
			},
		},
		"subclassfeature9": {
			name: "Restorative Reagents",
			source: [["EFA", 14]],
			minlevel: 9,
			description: desc("I can cast *Lesser Restoration* without a spell slot if I use Alchemist's Supplies as a Spell Focus."),
			descriptionFull: "You can cast *Lesser Restoration* without expending a spell slot and without preparing the spell, provided you use Alchemist's Supplies as the Spellcasting Focus. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			usages: "Intelligence modifier per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			limfeaname: "Restorative Reagents (Lesser Restoration)",
			spellcastingBonus: [{
				name: "Restorative Reagents",
				spells: ["lesser restoration"],
				selection: ["lesser restoration"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"lesser restoration": {
					components: "V,S,M\u0192",
					compMaterial: "Requires using Alchemist's Supplies as a Spellcasting Focus",
					changes: "With Restorative Reagents, I can cast this spell my Intelligence modifier (min 1) times per Long Rest without a spell slot or preparing it, if I use Alchemist's Supplies as my Spellcasting Focus.",
					affectsDuplicates: "bonus",
				},
			},
		},
		"subclassfeature15": {
			name: "Chemical Mastery",
			source: [["EFA", 14]],
			minlevel: 15,
			description: desc([
				"I have Resistance to Acid and Poison damage and Immunity to being Poisoned.",
				"Once per turn when I cast an Artificer spell that deals Acid, Fire, or Poison damage, I can deal +2d8 Force damage to one target. Once per Long Rest, I can cast *Tasha's Bubbling Cauldron* without a spell slot if I use Alchemist's Supplies as a Spellcasting Focus.",
			]),
			descriptionFull: [
				"You gain the following benefits.",
				"***Alchemical Eruption***. When you cast an Artificer spell that deals Acid, Fire, or Poison damage to a target, you can also deal 2d8 Force damage to that target. You can use this benefit only once on each of your turns.",
				"***Chemical Resistance***. You gain Resistance to Acid damage and Poison damage. You also gain Immunity to the Poisoned condition.",
				"***Conjured Cauldron***. You can cast *Tasha's Bubbling Cauldron* without expending a spell slot, without preparing the spell, and without Material components, provided you use Alchemist's Supplies as the Spellcasting Focus. Once you use this feature, you can't use it again until you finish a Long Rest.",
			],
			spellcastingBonus: [{
				name: "Chemical Mastery",
				spells: ["tasha's bubbling cauldron"],
				selection: ["tasha's bubbling cauldron"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"tasha's bubbling cauldron": {
					components: "V,S,M\u0192",
					compMaterial: "Requires using Alchemist's Supplies as a Spellcasting Focus",
					changes: "With Chemical Mastery, I can cast this spell once per Long Rest without a spell slot, preparing it, or Material components, if I use Alchemist's Supplies as my Spellcasting Focus.",
					affectsDuplicates: "bonus",
				},
			},
			dmgres: ["Acid", "Poison"],
			savetxt: { immune: ["Poisoned"] },
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.thisWeapon[3] && /\bartificer\b/.test(v.thisWeapon[4]) && /acid|fire|poison/i.test(fields.Damage_Type)) {
							fields.Description += (fields.Description ? "; " : "") + "Once per turn +2d8 Force dmg";
						}
					},
					"Once per turn when I cast an Artificer spell that deals Acid, Fire, or Poison damage to a target, I can also deal 2d8 Force damage to that target.",
				],
			},
		},
	},
}, true);
AddSubClass("artificer", "armorer", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*armorer).*$/i,
	subname: "Armorer",
	source: [["EFA", 14]],
	fullname: "Armorer",
	attacks: [1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 14]],
			minlevel: 3,
			description: " [crafting armor takes me half the time]" + desc("Heavy armor training and Smith's Tools proficiency (other Artisan's Tools if already prof" + (typePF ? "icient" : "") + ")."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Armor Training***. You gain training with Heavy armor.",
				"***Tool Proficiency***. You gain proficiency with Smith's Tools. If you already have this tool proficiency, you gain proficiency with one other type of Artisan's Tools of your choice.",
				"***Armor Crafting***. When you craft nonmagical or magic armor, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["magic missile", "thunderwave", "mirror image", "shatter", "hypnotic pattern", "lightning bolt", "fire shield", "greater invisibility", "passwall", "wall of force"],
			armorProfs: [false, false, true, false],
			toolProfs: ["Smith's Tools"],
		},
		/*
		"subclassfeature3.1": {
			name: "Armorer Spells",
			source: [["EFA", 15]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Armorer Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Magic Missile*, *Thunderwave*"],
					["5", "*Mirror Image*, *Shatter*"],
					["9", "*Hypnotic Pattern*, *Lightning Bolt*"],
					["13", "*Fire Shield*, *Greater Invisibility*"],
					["17", "*Passwall*, *Wall of Force*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Arcane Armor",
			source: [["EFA", 15]],
			minlevel: 3,
			description: desc("As a Magic action, I can use Smith's Tools to turn armor I wear into Arcane Armor that has no Strength requirement, can't be removed against my will, and I can use as a Spellcasting Focus for Artificer spells. As a Utilize action, I can don or doff it. After I finish a Short Rest, I can use Smith's Tools to change its model. Each has a weapon that I can use with " + (typePF ? "Intelligence." : "Int.")),
			descriptionFull: [
				"As a Magic action while you have Smith's Tools in hand, you can turn a suit of armor you are wearing into Arcane Armor. The armor continues to be Arcane Armor until you don another suit of armor or you die.",
				"You gain the following benefits while wearing your Arcane Armor.",
				"***No Strength Requirement***. If the armor normally has a Strength requirement, the Arcane Armor lacks this requirement for you.",
				"***Quick Don and Doff***. You can don or doff the armor as a Utilize action. The armor can't be removed against your will.",
				"***Spellcasting Focus***. You can use the Arcane Armor as a Spellcasting Focus for your Artificer spells.",
				"\n#Armor Model#",
				"You can customize your Arcane Armor. When you do so, choose one of the following armor models: Dreadnaught, Guardian, or Infiltrator. The model you choose gives you special benefits while you wear it.",
				"Each model includes a special weapon. When you attack with that weapon, you can add your Intelligence modifier, instead of your Strength or Dexterity modifier, to the attack and damage rolls.",
				"You can change the armor's model whenever you finish a Short or Long Rest if you have Smith's Tools in hand.",
			],
			action: [["action", " (create/don/doff)"]],
		},
		"subclassfeature3.2": { // includes Perfected Armor
			name: "Dreadnaught Armor Model",
			source: [["EFA", 15]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = n < 15 ? [
					"***Giant Stature***. As a Bonus Action, I can enlarge my armor for 1 min to gain +5 ft reach and become Large if there is enough space.",
					"***Force Demolisher***. Push or pull smaller creatures hit up to 10 ft straight away/toward me.",
				] :
					"***Giant Stature***. As a Bonus Action, I can enlarge my armor for 1 min to gain +10 ft reach, grow up to Huge if there's space, and get Adv on " + (typePF ? "Strength saves and" : "Str saves \x26") + " checks. Has ***Force Demolisher***.";
				return desc(txt);
			}),
			descriptionFull: [
				"***Dreadnaught***. You design your armor to become a towering juggernaut in battle. It has the following features:",
				" \u2022 **Force Demolisher**. An arcane wrecking ball or sledgehammer projects from your armor. The demolisher counts as a Simple Melee weapon with the Reach property, and it deals 1d10 Force damage on a hit. If you hit a creature that is at least one size smaller than you with the demolisher, you can push the creature up to 10 feet straight away from yourself or pull the creature up to 10 feet toward yourself.",
				" \u2022 **Giant Stature**. As a Bonus Action, you transform and enlarge your armor for 1 minute. For the duration, your reach increases by 5 feet, and if you are smaller than Large, you become Large, along with anything you are wearing. If there isn't enough room for you to increase your size, your size doesn't change. You can use this Bonus Action a number of times equal to your Intelligence modifier (minimum of once). You regain all expended uses when you finish a Long Rest.",
			],
			limfeaname: "Dreadnaught Armor (Giant Stature)",
			usages: "Giant Stature, Int mod per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: typePF ? "LR" : "Long Rest",
			action: [["bonus action", ""]],
			weaponOptions: [{
				regExpSearch: /^(?=.*force)(?=.*demolisher).*$/i,
				name: "Force Demolisher",
				source: [["EFA", 15]],
				ability: 4,
				type: "Simple",
				damage: [1, 10, "force"],
				range: "Melee",
				description: "Reach; Push or pull smaller creature 10 ft",
				abilitytodamage: true,
				efaArcaneArmorDamageUpgrade: "2d6",
				selectNow: true,
			}],
		},
		"subclassfeature3.3": { // includes Perfected Armor
			name: "Guardian Armor Model",
			source: [["EFA", 15]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = n < 15 ? [
					"***Defensive Field***. As a Bonus Action while Bloodied, I can gain " + n + " Temporary Hit Points (equal to my Artificer level) that last until I doff the armor.",
					"***Thunder Pulse***. Creatures hit get Disadv to attack others than me until my next turn starts.",
				] :
					"***Defensive Field***. As a Bonus Action while Bloodied, I can gain " + n + " Temp HP (Artificer level) until I doff the armor. ***Pull***. As a Reaction when a \u2264Huge creature I can see ends its turn within 30 ft, I can have it make a Str save or be pulled up to 25 ft toward me and, if it's then within 5 ft, can make a melee weapon attack against it. Has ***Thunder Pulse*** weapon.";
				return desc(txt);
			}),
			descriptionFull: [
				"***Guardian***. You design your armor to be in the front line of conflict. It has the following features:",
				" \u2022 **Thunder Pulse**. You can discharge concussive blasts with strikes from your armor. The pulse counts as a Simple Melee weapon and deals 1d8 Thunder damage on a hit. A creature hit by the pulse has Disadvantage on attack rolls against targets other than you until the start of your next turn.",
				" \u2022 **Defensive Field**. While Bloodied, you can take a Bonus Action to gain Temporary Hit Points equal to your Artificer level. You lose these Temporary Hit Points if you doff the armor.",
			],
			action: [["bonus action", "Guardian Armor (Defensive Field)"]],
			weaponOptions: [{
				regExpSearch: /^(?=.*thunder)(?=.*pulse).*$/i,
				name: "Thunder Pulse",
				source: [["EFA", 15]],
				ability: 4,
				type: "Simple",
				damage: [1, 8, "thunder"],
				range: "Melee",
				description: "Target Disadv on attacks vs others than me until my next turn starts",
				abilitytodamage: true,
				efaArcaneArmorDamageUpgrade: "1d10",
				selectNow: true,
			}],
			additional: levels.map(function (n) {
				return n < 3 ? "" : n < 15 ? n + " Temp HP" :
					// Pull is from Perfected Armor
					n + " Temp HP; Pull, Int mod per " + (typePF ? "LR" : "Long Rest");
			}),
		},
		"subclassfeature3.4": { // includes Perfected Armor
			name: "Infiltrator Armor Model",
			source: [["EFA", 15]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = n < 15 ? [
					"***Powered Steps***. +5 ft Speed. ***Dampening Field***. Advantage on Dexterity (Stealth) checks.",
					"***Lightning Launcher***. Once on each of my turns when I hit a creature with it, +1d6 damage.",
				] : [
					"***Lightning Launcher***. 1/turn +1d6 dmg. " + (typePF ? "Target has" : "Hit:") + " 5-ft radius Dim Light \x26 Disadv to attack me until my next turn starts. ***Powered Steps***. +5 ft Speed. ***Dampening Field***. Adv on Stealth.",
					"***Flight***. As a Bonus Action, I can gain a Fly Speed of twice my Speed " + (typePF ? "until" : "till") + " the end of the turn.",
				];
				return desc(txt);
			}),
			descriptionFull: [
				"***Infiltrator***. You customize your armor for subtler undertakings. It has the following features:",
				" \u2022 **Lightning Launcher**. A gemlike node appears on your armor, from which you can shoot bolts of lightning. The launcher counts as a Simple Ranged weapon with a normal range of 90 feet and a long range of 300 feet, and it deals 1d6 Lightning damage on a hit. Once on each of your turns when you hit a creature with the launcher, you can deal an extra 1d6 Lightning damage to that target.",
				" \u2022 **Powered Steps**. Your Speed increases by 5 feet.",
				" \u2022 **Dampening Field**. You have Advantage on Dexterity (Stealth) checks. If the armor imposes Disadvantage on such checks, the Advantage and Disadvantage cancel each other, as normal.",
			],
			weaponOptions: [{
				regExpSearch: /^(?=.*lightning)(?=.*launcher).*$/i,
				name: "Lightning Launcher",
				source: [["EFA", 15]],
				ability: 4,
				type: "Simple",
				damage: [1, 6, "lightning"],
				range: "90/300 ft",
				description: "+1d6 damage once on each of my turns",
				abilitytodamage: true,
				efaArcaneArmorDamageUpgrade: "2d6",
				selectNow: true,
			}],
			// Flight is from Perfected Armor
			additional: levels.map(function (n) {
				return n < 15 ? "" : "Flight, " + (typePF ? "Int" : "Intelligence") + " mod per Long Rest";
			}),
			// Optionally apply the speed and advantage with the automation
			extraname: "Infiltrator Armor - Automation",
			extrachoices: ["Apply Powered Steps (+5 ft speed) and Dampening Field (Stealth Advantage)"],
			"apply powered steps (+5 ft speed) and dampening field (stealth advantage)": {
				name: "Powered Steps and Dampening Field",
				source: [["EFA", 15]],
				speed: { walk: { spd: "+5", enc: "+5" } },
				advantages: [["Stealth", true]],
			},
		},
		"subclassfeature9": {
			name: "Improved Armorer",
			source: [["EFA", 15]],
			minlevel: 9,
			descriptionFull: [
				"You gain the following benefits.",
				"***Armor Replication***. You learn an additional plan for your Replicate Magic Item feature, and it must be in the Armor category. If you replace that plan, you must replace it with another Armor plan.",
				"In addition, you can create an additional item with that feature, and the item must also be in the Armor category.",
				"***Improved Arsenal***. You gain a +1 bonus to attack and damage rolls made with the special weapon of your Arcane Armor model.",
			],
			"improved armorer rules": {
				name: "Improved Armorer",
				source: [["EFA", 15]],
				extraname: "Armorer 9",
				description: desc("I learn an extra Replicate Magic Item plan and can have an extra active item, both of which must be an Armor. I have +1 to attack and damage rolls with my Arcane Armor's weapon."),
				additional: "+1 Armor plan, +1 max active items",
			},
			calcChanges: {
				atkCalc: [
					function (fields, v, output) {
						if (v.theWea && v.theWea.efaArcaneArmorDamageUpgrade) output.magic += 1;
					},
					"I have a +1 bonus to attack and damage rolls made with the special weapon of my Arcane Armor.",
				],
			},
			bonusClassExtrachoices: [{
				"class": "artificer",
				feature: "replicate magic item",
				bonus: 1,
			}],
			autoSelectExtrachoices: [{ extrachoice: "improved armorer rules" }],
		},
		"subclassfeature15": {
			name: "Perfected Armor",
			source: [["EFA", 16]],
			minlevel: 15,
			description: levels.map(function (n){
				return n < 20 ? " [improves Armor Model]" : undefined;
			}),
			descriptionFull: [
				"Your Arcane Armor gains additional benefits based on its model, as detailed below.",
				"***Dreadnaught***. The damage die of your Force Demolisher increases to 2d6 Force damage.",
				"In addition, when you use your Giant Stature, your reach increases by 10 feet, your size can increase to Large or Huge (your choice), and you have Advantage on Strength checks and Strength saving throws for the duration.",
				"***Guardian***. The damage die of your Thunder Pulse increases to 1d10 Thunder damage.",
				"In addition, when a Huge or smaller creature you can see ends its turn within 30 feet of you, you can take a Reaction to magically force that creature to make a Strength saving throw against your spell save DC. On a failed save, you pull the creature up to 25 feet directly toward you to an unoccupied space. If you pull the target to a space within 5 feet of yourself, you can make a melee weapon attack against it as part of this Reaction.",
				"You can take this Reaction a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
				"***Infiltrator***. The damage die of your Lightning Launcher increases to 2d6 Lightning damage. Any creature that takes Lightning damage from your Lightning Launcher glimmers with magical light until the start of your next turn. The glimmering creature sheds Dim Light in a 5-foot radius, and it has Disadvantage on attack rolls against you, as the light jolts it if it attacks you.",
				"Additionally, as a Bonus Action, you can gain a Fly Speed equal to twice your Speed until the end of the current turn. You can take this Bonus Action a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			action: [
				["reaction", "Guardian Armor (Pull)"],
				["bonus action", "Infiltrator Armor (Flight)"],
			],
			extraLimitedFeatures: [{
				name: "Guardian Armor (Pull)",
				usages: "Intelligence modifier per ",
				usagescalc: "event.value = Math.max(1, What('Int Mod'));",
				recovery: "Long Rest",
			}, {
				name: "Infiltrator Armor (Flight)",
				usages: "Intelligence modifier per ",
				usagescalc: "event.value = Math.max(1, What('Int Mod'));",
				recovery: "Long Rest",
			}],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea && v.theWea.efaArcaneArmorDamageUpgrade) {
							if (fields.Damage_Die.indexOf("1d" + v.theWea.damage[1]) !== -1) {
								fields.Damage_Die = fields.Damage_Die.replace("1d" + v.theWea.damage[1], v.theWea.efaArcaneArmorDamageUpgrade);
							}
							if (v.theWea.name == "Lightning Launcher") {
								fields.Description = fields.Description.replace("+1d6 damage once on each of my turns", "1/turn +1d6 damage") +
									"; Target 5-ft rad Dim Light \x26 Disadv to attack me until my next SoT";
							}
						}
					},
					"My Arcane Armor special weapons deal more damage: Thunder Pulse deals 1d10, and the Force Demolisher and Lightning Launcher deal 2d6." +
						"\n \u2022 The Lightning Launcher makes the target glimmer with magic light until the start of my next turn. The glimmering creature sheds Dim Light in a 5-ft radius, and it has Disadvantage on attack rolls against me.",
					5,
				],
			},
		},
	},
}, true);
AddSubClass("artificer", "artillerist", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*artillerist).*$/i,
	subname: "Artillerist",
	source: [["EFA", 16]],
	fullname: "Artillerist",
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 16]],
			minlevel: 3,
			description: " [crafting wands takes me half the time]" + desc("Martial Ranged weapons \x26 Woodcarver's Tools proficiency (other Artisan's Tools if I'm prof)."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Ranged Weaponry***. You gain proficiency with Martial Ranged weapons.",
				"***Tool Proficiency***. You gain proficiency with Woodcarver's Tools. If you already have this proficiency, you gain proficiency with one other type of Artisan's Tools of your choice.",
				"***Wand Crafting***. When you craft a magic Wand, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["shield", "thunderwave", "scorching ray", "shatter", "fireball", "wind wall", "ice storm", "wall of fire", "cone of cold", "wall of force"],
			weaponProfs: [false, false, ["Martial Ranged Weapons"]],
			toolProfs: ["Woodcarver's Tools"],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (!fields.Proficiency && v.isRangedWeapon && v.theWea && /martial/i.test(v.theWea.type)) {
							fields.Proficiency = true;
						};
					},
					"",
					1,
				],
			},
		},
		/*
		"subclassfeature3.1": {
			name: "Artillerist Spells",
			source: [["EFA", 16]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Artillerist Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Shield*, *Thunderwave*"],
					["5", "*Scorching Ray*, *Shatter*"],
					["9", "*Fireball*, *Wind Wall*"],
					["13", "*Ice Storm*, *Wall of Fire*"],
					["17", "*Cone of Cold*, *Wall of Force*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Eldritch Cannon",
			source: [["EFA", 16]],
			minlevel: 3,
			description: desc([
				"As a Magic action, I can use Smith's or Woodcarver's Tools to create an Eldritch Cannon within 5 ft. It lasts for 1 hour, until it has 0 HP, or until I dismiss it as a Magic action.",
				"As a Bonus Action while within 60 ft, I can have it move 15 ft and use Flamethrower, Force Ballista, or Protector. I can expend a spell slot (SS 1+) to restore use of this feature.",
				"I decide its size (Small/Tiny), appearance, and if I'm carrying it or not. See companion page.",
			]),
			descriptionFull: [
				"Using Smith's Tools or Woodcarver's Tools, you can take a Magic action to create a Small or Tiny Eldritch Cannon in an unoccupied space on a horizontal surface within 5 feet of yourself. You determine its appearance, including whether you carry it or not (and your choice of legs or wheels, for the latter). It disappears if it is reduced to 0 Hit Points or after 1 hour. You can dismiss it early as a Magic action.",
				"Once you create a cannon, you can't do so again until you finish a Long Rest or expend a spell slot to create one. You can have only one cannon at a time and can't create one while you already have one.",
			],
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 1+",
			additional: levels.map(function (n) {
				return n < 3 ? "" : n < 15 ? "1 cannon" : "2 cannons";
			}),
			action: [["action", " (create/dismiss)"], ["bonus action", " (activate)"]],
			creaturesAdd: [["Eldritch Cannon", true]],
			creatureOptions: [{
				name: "Eldritch Cannon",
				source: [["EFA", 16]],
				size: [4, 5],
				type: "Object",
				alignment: "",
				ac: 18,
				hp: 15,
				hd: [],
				speed: "15 ft",
				scores: [10, 10, 10, 10, 10, 10],
				immunities: "Poison, Psychic",
				passivePerception: 10,
				challengeRating: "0",
				proficiencyBonus: 2,
				proficiencyBonusLinked: true,
				attacksAction: 0,
				attacks: [{
					name: "Flamethrower",
					ability: 4,
					damage: [2, 8, "fire"],
					range: "15-ft Cone",
					description: "Dex save for half damage; Unattended flammable objects start burning",
					dc: true,
					useSpellMod: "artificer",
					abilitytodamage: false,
					tooltip: "The cannon blasts fire in a 15-ft Cone. Each creature in that area makes a Dexterity saving throw against its creator's spell save DC, taking 2d8 Fire damage on a failed save or half as much damage on a successful one. Flammable objects in the Cone that aren't being worn or carried start burning.",
				}, {
					name: "Force Ballista",
					ability: 4,
					damage: [2, 8, "force"],
					range: "120 ft",
					description: "Creature hit is pushed 5 ft away",
					useSpellMod: "artificer",
					abilitytodamage: false,
					tooltip: "Its creator makes a ranged spell attack originating from the cannon at one creature or object within 120 ft of it. On a hit, the target takes 2d8 Force damage, and if the target is a creature, it is pushed up to 5 ft away from the cannon.",
				}, {
					name: "Detonate",
					ability: 4,
					damage: [3, 10, "force"],
					range: "20-ft Emanation",
					description: "Dex save for half damage; Destroys the cannon",
					dc: true,
					useSpellMod: "artificer",
					abilitytodamage: false,
					tooltip: "When the cannon takes damage, its creator can take a Reaction to command the cannon to detonate if they are within 60 ft of it. Doing so destroys the cannon and forces each creature within 20 ft of it to make a Dexterity saving throw against its creator's spell save DC, taking 3d10 Force damage on a failed save or half as much damage on a successful one.",
				}],
				features: [{
					name: "Healing",
					description: "The cannon regains 2d6 HP whenever *Mending* is cast on it.",
				}, {
					name: "Creator",
					description: "As an object, the cannon only acts when activated by its creator and uses its creator's spell attack and save DC. It has five times its creator's Artificer level in HP. It disappears after 1 hour, when reduced to 0 HP, or when its creator dismisses it as a Magic action.",
				}],
				traits: [{
					name: "Activate Cannon",
					description: "As a Bonus Action while within 60 ft of the cannon, its creator can order it to use Flamethrower, Force Ballista, or Protector, and can direct it to move up to 15 ft before or after that.",
				}, {
					name: "Protector",
					description: "The cannon emits a burst of positive energy that grants itself and each creature of its creator's choice within 10 ft of it a number of Temporary Hit Points equal to 1d8 + its creator's Intelligence modifier (min +1).",
				}, {
					name: "Explosive Cannon (Artillerist 9)",
					minlevel: 9,
					description: "As a Reaction when the cannon takes damage, its creator can detonate it if within 60 ft, see the attack section.",
					eval: function (prefix, lvl) {
						var damageAttacks = /Flamethrower|Force Ballista/i;
						var addedDetonate = false;
						for (var i = 1; i <= 3; i++) {
							var fld = prefix + "Comp.Use.Attack." + i + ".Weapon Selection";
							var value = What(fld);
							if (damageAttacks.test(value)) {
								// upgrade the damage of the attacks
								Value(prefix + "BlueText.Comp.Use.Attack." + i + ".Damage Die", "3d8");
							} else if (!value && !addedDetonate) {
								// add the Detonate attack entry
								Value(fld, "Detonate");
								addedDetonate = true;
							}
						}
						// upgrade Temp HP of Protector
						var traits = prefix + "Comp.Use.Traits";
						Value(traits, What(traits).replace("1d8 + ", "2d8 + "));
					},
					removeeval: function (prefix, lvl) {
						var damageAttacks = /Flamethrower|Force Ballista/i;
						var detonateRx = /Detonate/i;
						for (var i = 1; i <= 3; i++) {
							var fld = prefix + "Comp.Use.Attack." + i + ".Weapon Selection";
							var value = What(fld);
							if (damageAttacks.test(value)) {
								// reset the damage of the attacks
								Value(prefix + "BlueText.Comp.Use.Attack." + i + ".Damage Die", "2d8");
							} else if (detonateRx.test(value)) {
								// remove the Detonate attack entry
								Value(fld, "");
							}
						}
						// reset Temp HP of Protector
						var traits = prefix + "Comp.Use.Traits";
						Value(traits, What(traits).replace("2d8 + ", "1d8 + "));
					},
				}, {
					name: "Shimmering Field Projection (Artillerist 15)",
					minlevel: 15,
					description: "The cannon's creator and their allies have Half Cover while within 10 ft of the cannon.",
				}],
				minlevelLinked: ["artificer"],
				header: "Object",
				calcChanges: {
					hp: function (totalHD, HDobj, prefix) {
						if (!classes.known.artificer) return;
						var artLvl = classes.known.artificer.level;
						HDobj.alt.push(5 * artLvl);
						HDobj.altStr.push(" = 5 \xD7 " + artLvl + " from five times its creator's Artificer level");
					},
					setAltHp: true,
				},
				eval: function (prefix, lvl) {
					// remove the Detonate attack if adding this creature before artificer level 9
					if (lvl[0] < 9) Value(prefix + "Comp.Use.Attack.3.Weapon Selection", "");
				},
			}],
		},
		"subclassfeature5": {
			name: "Arcane Firearm",
			source: [["EFA", 17]],
			minlevel: 5,
			description: desc("After a Long Rest, I can use Woodcarver's Tools to turn a Rod, Staff, Wand, or Martial Ranged weapon into my Arcane Firearm. I can use it for my Artificer spells as a Spellcasting Focus and when I do, my Artificer spells cast through it add +1d8 to one damage roll."),
			descriptionFull: [
				"When you finish a Long Rest, you can use Woodcarver's Tools to carve special sigils into a Rod, Staff, Wand, or Martial Ranged weapon and thereby turn it into your Arcane Firearm. The sigils disappear from the object if you later carve them on a different item. The sigils otherwise last indefinitely.",
				"You can use your Arcane Firearm as a Spellcasting Focus for your Artificer spells. When you cast an Artificer spell through the firearm, roll 1d8, and you gain a bonus to one of the spell's damage rolls equal to the number rolled.",
			],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.thisWeapon[3] && (/\bartificer\b/.test(v.thisWeapon[4]) || (SpellsList[v.thisWeapon[3]].level === 0 && SpellsList[v.thisWeapon[3]].classes.indexOf("artificer") !== -1))) {
							fields.Damage_Die = fields.Damage_Die.replace(/D/g, "d");
							var d8Regex = /(B|C|\d+)d8/;
							if (d8Regex.test(fields.Damage_Die)) {
								var pre = fields.Damage_Die.match(d8Regex)[1];
								var replace = pre === "B" ? "C" : pre === "C" ? "Q" : Number(pre) + 1;
								fields.Damage_Die = fields.Damage_Die.replace(d8Regex, replace + "d8");
							} else if (v.thisWeapon[3] === "eldritch blast") {
								fields.Description += (fields.Description ? "; " : "") + "One ray +1d8 dmg";
							} else {
								fields.Damage_Die += "+1d8";
							}
						}
					},
					"If I use my Arcane Firearm as a Spellcasting Focus for an Artificer spell, I can add +1d8 to one of the spell's damage rolls.",
					10,
				],
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer") return;
						return genericSpellDmgEdit(spellKey, spellObj, "\\w+\\.?", "1d8", true, true);
					},
					"If I use my Arcane Firearm as a Spellcasting Focus for an Artificer spell, I can add +1d8 to one of the spell's damage rolls.",
				],
			},
		},
		"subclassfeature9": {
			name: "Explosive Cannon",
			source: [["EFA", 17]],
			minlevel: 9,
			description: desc("As a Reaction when my cannon takes damage within 60 ft of me, I can detonate it. My cannon's damage rolls and Protector's Temp HP increase by 1d8. See Companion page."),
			descriptionFull: [
				"Every Eldritch Cannon you create is now more destructive. You gain the following benefits.",
				"***Detonate***. When your cannon takes damage, you can take a Reaction to command the cannon to detonate if you are within 60 feet of it. Doing so destroys the cannon and forces each creature within 20 feet of it to make a Dexterity saving throw against your spell save DC, taking 3d10 Force damage on a failed save or half as much damage on a successful one.",
				"***Firepower***. The cannon's damage rolls and the number of Temporary Hit Points granted by Protector increase by 1d8.",
			],
			action: [["reaction", "Detonate Eldritch Cannon"]],
		},
		"subclassfeature15": {
			name: "Fortified Position",
			source: [["EFA", 17]],
			minlevel: 15,
			description: desc([
				"I can now create two cannons with the same Magic action. I must expend a spell slot to create each unless free. I can also activate both with the same Bonus Action.",
				"My allies and I have Half Cover while within 10 ft of my Eldritch Cannon.",
			]),
			descriptionFull: [
				"You're a master at forming well-defended emplacements using your Eldritch Cannon. You gain the following benefits.",
				"***Double Firepower***. You can now have two cannons at the same time, and you can create two with the same Magic action. (If you expend a spell slot to create the first cannon, you must expend another spell slot to create the second.) You can activate both of them with the same Bonus Action, ordering them to use the same activation option or different ones. You can't create a third cannon while you have two.",
				"***Shimmering Field Projection***. You and your allies have Half Cover while within 10 feet of your Eldritch Cannon.",
			],
		},
	},
}, true);
AddSubClass("artificer", "battle smith", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*battle)(?=.*smith).*$/i,
	subname: "Battle Smith",
	source: [["EFA", 18]],
	fullname: "Battle Smith",
	attacks: [1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 18]],
			minlevel: 3,
			description: " [crafting weapons takes me half the time]" + desc("I gain proficiency with Smith's Tools (or another Artisan's Tools if I'm already proficient)."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Tool Proficiency***. You gain proficiency with Smith's Tools. If you already have this proficiency, you gain proficiency with one other type of Artisan's Tools of your choice.",
				"***Weapon Crafting***. When you craft a nonmagical or magic weapon, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["heroism", "shield", "shining smite", "warding bond", "aura of vitality", "conjure barrage", "aura of purity", "fire shield", "banishing smite", "mass cure wounds"],
			toolProfs: ["Smith's Tools"],
		},
		/*
		"subclassfeature3.1": {
			name: "Battle Smith Spells",
			source: [["EFA", 18]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Battle Smith Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Heroism*, *Shield*"],
					["5", "*Shining Smite*, *Warding Bond*"],
					["9", "*Aura of Vitality*, *Conjure Barrage*"],
					["13", "*Aura of Purity*, *Fire Shield*"],
					["17", "*Banishing Smite*, *Mass Cure Wounds*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Battle Ready",
			source: [["EFA", 18]],
			minlevel: 3,
			description: desc("I gain Martial weapon proficiency. I can use a proficient weapon as an Artificer Spellcasting Focus. I can use Int instead of Str or Dex for attack and damage rolls with magic weapons."),
			descriptionFull: [
				"Your combat training and your experiments with magic have paid off in two ways.",
				"***Arcane Empowerment***. When you attack with a magic weapon, you can use your Intelligence modifier, instead of your Strength or Dexterity modifier, for the attack and damage rolls.",
				"***Weapon Knowledge***. You gain proficiency with Martial weapons. You can use a weapon with which you have proficiency as a Spellcasting Focus for your Artificer spells.",
			],
			weaponProfs: [false, true],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (!v.isSpell && (v.theWea.isMagicWeapon || v.thisWeapon[1]) && (fields.Mod === 1 || fields.Mod === 2) && Number(What("Int")) > Number(What(fields.Mod === 1 ? "Str" : "Dex"))) {
							fields.Mod = 4;
						}
					},
					"I can use my Intelligence modifier instead of Strength or Dexterity for the attack and damage rolls of magic weapons.",
				],
			},
		},
		"subclassfeature3.2": {
			name: "Steel Defender",
			source: [["EFA", 18]],
			minlevel: 3,
			description: desc("I have a Steel Defender that obeys me and acts on my turn. It only takes the Dodge action unless I command it as a Bonus Action. Within 1 hour of its death, I can touch it and expend a spell slot as a Magic action to have it revive after 1 min. After a Long Rest, I can use Smith's Tools to create a new one, but I can only ever have one. See Companion page."),
			descriptionFull: [
				"Your tinkering has borne you a companion, a **Steel Defender**. You determine the defender's appearance and whether it has two legs or four; your choices don't affect the defender's game statistics.",
				"The **defender** is Friendly to you and your allies and obeys you. It vanishes if you die.",
				"***The Defender in Combat***. In combat, the defender acts during your turn. It can move and take its Reaction on its own, but the only action it takes is the Dodge action unless you take a Bonus Action to command it to take an action. If you have the Incapacitated condition, the defender acts on its own and isn't limited to the Dodge action.",
				"***Restoring or Replacing the Defender***. If the defender has died within the last hour, you can take a Magic action to touch it and expend a spell slot. The defender returns to life after 1 minute with all its Hit Points restored.",
				"Whenever you finish a Long Rest, you can create a new **defender** if you have Smith's Tools in hand. If you already have a defender from this feature, the first one vanishes.",
			],
			action: [["bonus action", " (command)"], ["action", " (revive)"]],
			creaturesAdd: [["Steel Defender", true]],
			creatureOptions: [{
				name: "Steel Defender",
				source: [["EFA", 19]],
				size: 3,
				type: "Construct",
				alignment: "Neutral",
				ac: "12+oInt",
				hp: 20,
				hd: [1, 8],
				hdLinked: ["artificer"],
				minlevelLinked: ["artificer"],
				speed: "40 ft",
				scores: [14, 12, 14, 4, 10, 6],
				immunities: "Poison; Charmed, Exhaustion, Poisoned",
				senses: "Darkvision 60 ft",
				passivePerception: 10,
				languages: "Understands the languages of its creator",
				challengeRating: "0",
				proficiencyBonus: 2,
				proficiencyBonusLinked: true,
				attacksAction: 1,
				attacks: [{
					name: "Force-Empowered Rend",
					ability: 4, // will be overridden by useSpellMod
					damage: [1, 8, "force"],
					range: "Melee (5 ft)",
					description: "",
					modifiers: ["", "2+oInt"],
					abilitytodamage: false,
					useSpellMod: "artificer",
				}, {
					name: "Deflect Attack (Reaction)",
					ability: 0,
					damage: [1, 4, "force"],
					range: "Melee (5 ft)",
					description: "After using the Reaction, the attacker takes this damage, no attack roll required",
					modifiers: ["-Prof", "oInt"],
					abilitytodamage: false,
				}],
				features: [{
					name: "Creator",
					description: "The defender obeys its creator and is Friendly to them and their allies. It acts during its creator's turn. It can move and take its Reaction on its own, but only takes the Dodge action unless its creator takes a Bonus Action to command it to take another action. If its creator is Incapacitated, it can take any action, not just Dodge. It vanishes if its creator dies.",
				}, {
					name: "Restoration",
					description: "Within an hour of its death, its creator can touch the defender and take a Magic action to expend a spell slot to have it revive after 1 minute with all its HP.",
				}],
				traits: [{
					name: "Steel Bond",
					description: "The defender adds its " + (typePF ? "creator's " : "") + "Proficiency Bonus to all its ability checks and " + (typePF ? "saving throws" : "saves") + ".",
					addMod: [{
						type: "skill", field: "all", mod: "Prof",
						text: "The defender adds its creator's Proficiency Bonus to all its ability checks and saving throws.",
					}, {
						type: "skill", field: "Init", mod: "Prof",
						text: "The defender adds its creator's Proficiency Bonus to all its ability checks and saving throws.",
					}, {
						type: "save", field: "all", mod: "Prof",
						text: "The defender adds its creator's Proficiency Bonus to all its ability checks and saving throws.",
					}],
				}],
				actions: [{
					name: "Repair (3/Day)",
					description: "The defender, or one Construct or object it can see within 5 ft of itself, regains 2d8 + its creator's Intelligence modifier HP.",
				}, {
					name: "Deflect Attack",
					description: "As a Reaction when a creature the defender can see within 5 ft makes an attack against a creature other than the defender, the defender can impose Disadvantage on the attack roll.",
				}, {
					name: "Arcane Jolt (Battle Smith 9)",
					minlevel: 9,
					description: "Once per turn when the defender hits a target, its creator can use Arcane Jolt to deal +2d6 Force damage to the target or to have a creature or object within 30 ft of the target regain 2d6 HP.",
					eval: function (prefix, lvl) {
						Value(prefix + "Comp.Use.Attack.1.Description", "Arcane Jolt (2d6): Once per turn on hit, deal Force damage or heal target in 30 ft");
					},
					removeeval: function (prefix, lvl) {
						Value(prefix + "Comp.Use.Attack.1.Description", "");
					},
				}, {
					name: "Improved Defender (Battle Smith 15)",
					minlevel: 15,
					description: "Improves Deflect Attack and Arcane Jolt.",
					eval: function (prefix, lvl) {
						var traits = prefix + "Comp.Use.Traits";
						var attack = prefix + "Comp.Use.Attack.";
						// Apply Improved Jolt to attacks and traits
						ReplaceString(attack + "1.Description", "Arcane Jolt (4d6)", false, "Arcane Jolt (2d6)");
						ReplaceString(traits, "4d6", false, /2d6/g, true);
						// Add Deflect Attack (Reaction) attack
						Value(attack + "2.Weapon Selection", "Deflect Attack (Reaction)");
						// Apply Improved Deflection
						ReplaceString(traits, "$1 and the attacker takes 1d4 + its creator's Intelligence mod Force damage.", false, /(impose Disadvantage on the attack roll)\./i, true);
					},
					removeeval: function (prefix, lvl) {
						var traits = prefix + "Comp.Use.Traits";
						var attack = prefix + "Comp.Use.Attack.";
						// Remove Improved Jolt from attacks and traits
						ReplaceString(attack + "1.Description", "Arcane Jolt (2d6)", false, "Arcane Jolt (4d6)");
						ReplaceString(traits, "2d6", false, /4d6/g, true);
						// Remove Deflect Attack (Reaction) attack
						Value(attack + "2.Weapon Selection", "");
						// Apply Improved Deflection
						ReplaceString(traits, "$1.", false, /(impose Disadvantage on the attack roll).*?\./i, true);
					},
				}],
				header: "Construct",
				calcChanges: {
					hp: function (totalHD, HDobj, prefix) {
						if (!classes.known.artificer) return;
						var artLvl = classes.known.artificer.level;
						HDobj.alt.push(5 + 5 * artLvl);
						HDobj.altStr.push(" = 5 as a base\n + 5 \xD7 " + artLvl + " from five times its creator's Artificer level (" + (5 * artLvl) + ")");
					},
					setAltHp: true,
				},
				eval: function (prefix, lvl) {
					// remove the Deflect Attack (Reaction) attack if adding this creature before artificer level 15
					if (lvl[0] < 15) Value(prefix + "Comp.Use.Attack.2.Weapon Selection", "");
				},
			}],
		},
		"subclassfeature5": {
			name: "Extra Attack",
			source: [["EFA", 19]],
			minlevel: 5,
			description: desc("I can attack twice when I take the Attack action on my turn. I can forgo one of these attacks to command my Steel Defender to use Force-Empowered Rend."),
			descriptionFull: "You can attack twice instead of once whenever you take the Attack action on your turn. You can forgo one of your attacks when you take the Attack action to command your **Steel Defender** to take the Force-Empowered Rend action.",
		},
		"subclassfeature9": {
			name: "Arcane Jolt",
			source: [["EFA", 19]],
			minlevel: 9,
			description: levels.map(function (n) {
				var d6s = n < 15 ? 2 : 4;
				return desc("Once per turn when I hit with a magic weapon or my Steel Defender hits, I can deal +" + d6s + "d6 Force damage to the target or heal a creature within 30 ft of the target " + d6s + "d6 HP.")
			}),
			descriptionFull: [
				"When either you hit a target with an attack roll using a magic weapon or your **Steel Defender** hits a target, you can channel magical energy through the strike to create one of the following effects:",
				" \u2022 **Destructive Energy**. The target takes an extra 2d6 Force damage.",
				" \u2022 **Restorative Energy**. Choose one creature or object you can see within 30 feet of the target. Healing energy flows into the chosen recipient, restoring 2d6 Hit Points to it.",
				"You can use this energy a number of times equal to your Intelligence modifier (minimum of once), but you can do so no more than once per turn. You regain all expended uses when you finish a Long Rest.",
			],
			additional: levels.map(function (n) {
				return n < 9 ? "" : (n < 15 ? 2 : 4) + "d6";
			}),
			usages: "Int mod per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
		},
		"subclassfeature15": {
			name: "Improved Defender",
			source: [["EFA", 19]],
			minlevel: 15,
			description: desc("When my Steel Defender uses Deflect Attack, the attacker takes 1d4 + my Int mod Force damage. My Arcane Jolt deals or heals 4d6, which is included above."),
			descriptionFull: [
				"Your Arcane Jolt and **Steel Defender** have become more powerful, granting these benefits.",
				"***Improved Jolt***. The extra damage and healing of your Arcane Jolt both increase to 4d6.",
				"***Improved Deflection***. Whenever your **Steel Defender** uses its Deflect Attack, the attacker takes Force damage equal to 1d4 plus your Intelligence modifier.",
			],
		},
	},
}, true);
AddSubClass("artificer", "cartographer", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*cartographer).*$/i,
	subname: "Cartographer",
	source: [["EFA", 20]],
	fullname: "Cartographer",
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 20]],
			minlevel: 3,
			description: " [crafting spell scrolls takes me half the time]" + desc("Calligrapher's Supplies \x26 Cartographer's Tools proficiency (other Artisan's Tools if " + (typePF ? "already" : "I'm") + " prof)."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Tool Proficiency***. You gain proficiency with Calligrapher's Supplies and Cartographer's Tools. If you already have one of these proficiencies, you gain proficiency with one other type of Artisan's Tools of your choice (or with two other types if you have both).",
				"***Scroll Crafting***. When you scribe a *Spell Scroll* using the crafting rules in the *Player's Handbook*, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["faerie fire", "guiding bolt", "healing word", "locate object", "mind spike", "call lightning", "clairvoyance", "banishment", "locate creature", "scrying", "teleportation circle"],
			toolProfs: ["Calligrapher's Supplies", "Cartographer's Tools"],
		},
		/*
		"subclassfeature3.1": {
			name: "Cartographer Spells",
			source: [["EFA", 20]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Cartographer Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Faerie Fire*, *Guiding Bolt*, *Healing Word*"],
					["5", "*Locate Object*, *Mind Spike*"],
					["9", "*Call Lightning*, *Clairvoyance*"],
					["13", "*Banishment*, *Locate Creature*"],
					["17", "*Scrying*, *Teleportation Circle*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Adventurer's Atlas",
			source: [["EFA", 20]],
			minlevel: 3,
			description: desc("After a Long Rest, I can use Cartographer's Tools to give maps to 1 + my Int mod creatures (me included, min 2) until I die or use this again. Holders add +1d4 " + (typePF ? "to " : "") + "Initiative" + (typePF ? " rolls" : "") + ", know where other holders on the same plane are, and can target each other regardless of sight or cover."),
			descriptionFull: [
				"Whenever you finish a Long Rest while holding Cartographer's Tools, you can use that tool to create a set of magical maps by touching at least two creatures (one of whom can be yourself), up to a maximum number of creatures equal to 1 plus your Intelligence modifier (minimum of two creatures). Each target receives a magical map, which constantly updates to show the relative position of all the map holders but is illegible to all others. The maps last until you die or until you use this feature again, at which point any existing maps created by this feature immediately vanish.",
				"While carrying the map, a target gains the following benefits.",
				"***Awareness***. The target adds 1d4 to its Initiative rolls.",
				"***Positioning***. The target knows the location of all other map holders that are on the same plane of existence as itself. When casting a spell or creating another effect that requires being able to see the effect's target, a map holder can target another map holder regardless of sight or cover, so long as the other map holder is still within the effect's range.",
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "1 + Intelligence modifier maps";
			}),
		},
		"subclassfeature3.2": {
			name: "Mapping Magic",
			source: [["EFA", 21]],
			minlevel: 3,
			description: desc("***Portal Jump***. I can use half my Speed to teleport 10 ft to a space I " + (typePF ? "can " : "") + "see, or " + (typePF ? "within 5 ft of" : "next to") + " a map holder in 30 ft. ***Illuminated Cartography (Int mod/LR)***. Cast *Faerie Fire* with no spell slot."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Illuminated Cartography***. You can cast *Faerie Fire* without expending a spell slot, outlining the affected creatures as if in ink. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
				"***Portal Jump***. On your turn, you can spend an amount of movement equal to half your Speed (round down) to teleport to an unoccupied space you can see within 10 feet of yourself or within 5 feet of a creature that is within 30 feet of you and holding one of your Adventurer's Atlas maps. You can't use this benefit if your Speed is 0.",
			],
			usages: typePF ? "Int mod per " : "Intelligence mod per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			additional: "Faerie Fire",
			spellChanges: {
				"faerie fire": {
					firstCol: "oncelr+markedbox",
					changes: "With Mapping Magic, I can cast this spell my Intelligence modifier (min 1) times per Long Rest without expending a spell slot.",
				},
			},
		},
		"subclassfeature5": {
			name: "Guided Precision",
			source: [["EFA", 21]],
			minlevel: 5,
			description: desc("Once per turn when I cast a Cartographer spell or hit a creature affected by my *Faerie Fire*, I can add my Int mod to one damage roll. Damage can't end my *Faerie Fire* Concentration."),
			descriptionFull: [
				"Once per turn, whenever you cast a spell from your Cartographer Spells list or hit a creature affected by your *Faerie Fire* with an attack roll, you can add your Intelligence modifier to one damage roll of the spell or attack.",
				"In addition, taking damage can't cause you to lose Concentration on *Faerie Fire*.",
			],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer") return;
						var aCartoSpells = ["guiding bolt", "mind spike", "call lightning"];
						var toAdd = Math.max(Number(What("Int Mod")), 0);
						if (toAdd && aCartoSpells.indexOf(spellKey) !== -1) {
							return genericSpellDmgEdit(spellKey, spellObj, "\\w+\\.?", toAdd, true, true);
						}
					},
					"Once per turn, I can add my Intelligence modifier to one damage roll of a spell from my Cartographer Spells list or of an attack roll that hits a creature affected by my Faerie Fire.",
				],
			},
		},
		"subclassfeature9": {
			name: "Ingenious Movement",
			source: [["EFA", 21]],
			minlevel: 9,
			description: desc("When I use Flash of Genius, I or a willing creature I can see within 30 ft can teleport up to 30 ft to an unoccupied space that I can see as part of that same Reaction."),
			descriptionFull: "When you use your Flash of Genius, you or a willing creature of your choice that you can see within 30 feet of yourself can teleport up to 30 feet to an unoccupied space you can see as part of that same Reaction.",
		},
		"subclassfeature15": {
			name: "Superior Atlas",
			source: [["EFA", 21]],
			minlevel: 15,
			description: levels.map(function (n) {
				return desc([
					"***Safe Haven***. When a map holder drops to 0 HP but isn't killed, they can sacrifice their map to have " + (n * 2) + " HP (twice my Artificer level) and teleport within 5 ft of me or another holder.",
					"***Unerring Path (1/LR)***. While I hold a map, I can cast *Find the Path* without a spell slot.",
				]);
			}),
			additional: levels.map(function (n) {
				return (n * 2) + " HP";
			}),
			descriptionFull: [
				"Your Adventurer's Atlas improves, gaining the following benefits.",
				"***Safe Haven***. When a map holder would be reduced to 0 Hit Points but not killed outright, that creature can destroy its map. The creature's Hit Points instead change to a number equal to twice your Artificer level, and the creature is teleported to an unoccupied space within 5 feet of you or another map holder of its choice.",
				"***Unerring Path***. If you are one of the map holders for your Adventurer's Atlas, you can cast *Find the Path* without expending a spell slot, without preparing the spell, and without needing spell components. Once you use this benefit, you can't use it again until you finish a Long Rest.",
			],
			spellcastingBonus: [{
				name: "Superior Atlas",
				spells: ["find the path"],
				selection: ["find the path"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"find the path": {
					components: "",
					compMaterial: "",
					changes: "With Superior Atlas, I can cast this spell once per Long Rest without a spell slot, preparing it, or spell components, if I am one of the map holders of my Adventurer's Atlas.",
				},
			},
		},
	},
}, true);

// Backgrounds and their corresponding Background Features
BackgroundList["aberrant heir"] = {
	regExpSearch: /^(?=.*aberrant)(?=.*heir).*$/i,
	name: "Aberrant Heir",
	source: [["EFA", 25]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Charisma",
	skills: ["History", "Intimidation"],
	toolProfs: ["Disguise Kit"],
	gold: 16,
	equipleft: [
		["Costume", "", 4],
		["Disguise kit", "", 3],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Aberrant Heir",
};
BackgroundFeatureList["aberrant heir"] = {
	description: "My aberrant dragonmark has made life challenging since it manifested. I might have hidden it or avoided notice, or met suspicion, fear, perhaps along outright antagonism of some dragonmarked houses. I might be associated with the House Tarkanan criminal organization, or I might find my own way in the world, relying on my wits and the power of my mark.",
	source: [["EFA", 25]],
	featsAdd: ["Aberrant Dragonmark"],
	descriptionFull: "Your aberrant dragonmark has made life challenging since it manifested. You might have hidden it successfully for most of your life or managed to avoid notice. Alternatively, you might have encountered suspicion and fear, perhaps coupled with the outright antagonism of one or more dragonmarked houses. You might have formed an association with the House Tarkanan criminal organization (named for one of the most notorious leaders of the aberrant dragonmarked in the War of the Mark twenty-five centuries ago). Or you might struggle to find your own way in the world, relying on your wits and the power of your mark.",
};
BackgroundList["archaeologist"] = {
	regExpSearch: /archaeologist/i,
	name: "Archaeologist",
	source: [["EFA", 26]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Wisdom",
	skills: ["History", "Survival"],
	toolProfs: ["Cartographer's Tools"],
	gold: 17,
	equipleft: [
		["Bullseye lantern", "", 2],
		["Cartographer's tools", "", 6],
		["Map or scroll case, with:", "", 1],
		["- Map", "", ""],
		["Shovel", "", 5],
		["Two-person tent", "", 20],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Archaeologist",
	// from Tomb of Annihilation:
	traitsSourceString: "ToA 192",
	trait: [
		"I love a good puzzle or mystery.",
		"I'm a pack rat who never throws anything away.",
		"Fame is more important to me than money.",
		"I have no qualms about stealing from the dead.",
		"I'm happier in a dusty old tomb than I am in the centers of civilization.",
		"Traps don't make me nervous. Idiots who trigger traps make me nervous.",
		"I might fail, but I will never give up.",
		"You might think I'm a scholar, but I love a good brawl. These fists were made for punching.",
	],
	ideal: [
		"**Preservation**. That artifact belongs in a museum. (Good)",
		"**Greed**. I won't risk my life for nothing. I expect some kind of payment. (Any)",
		"**Death Wish**. Nothing is more exhilarating than a narrow escape from the jaws of death. (Chaotic)",
		"**Dignity**. The dead and their belongings deserve to be treated with respect. (Lawful)",
		"**Immortality**. All my exploring is part of a plan to find the secret of everlasting life. (Any)",
		"**Danger**. With every great discovery comes grave danger. The two walk hand in hand. (Any)",
	],
	bond: [
		"Ever since I was a child, I've heard stories about a lost city. I aim to find it, learn its secrets, and earn my place in the history books.",
		"I want to find my mentor, who disappeared on an expedition some time ago.",
		"I have a friendly rival. Only one of us can be the best, and I aim to prove it's me.",
		"I won't sell an art object or other treasure that has historical significance or is one of a kind.",
		"I'm secretly in love with the wealthy patron who sponsors my archaeological exploits.",
		"I hope to bring prestige to a library, a museum, or a university.",
	],
	flaw: [
		"I have a secret fear of some common wild animal \u2015 and in my work, I see them everywhere.",
		"I can't leave a room without searching it for secret doors.",
		"When I'm not exploring dungeons or ruins, I get jittery and impatient.",
		"I have no time for friends or family. I spend every waking moment thinking about and preparing for my next expedition.",
		"When given the choice of going left or right, I always go left.",
		"I can't sleep except in total darkness.",
	],
	extra: [
		"Select a Signature Item",
		"10-foot pole",
		"Crowbar",
		"Hat",
		"Hooded lantern",
		"Medallion",
		"Shovel",
		"Sledgehammer",
		"Whip",
	],
};
BackgroundFeatureList["archaeologist"] = {
	description: "I've made a lifelong study of the lost and fallen cultures of the past, visiting their ruins, deciphering their writing, and examining their masterworks. I combine the qualities of a learned historian with the grit of a treasure hunter. Some archaeologists plunder treasures in search of wealth or fame, but most consider it their calling to learn from the past.",
	source: [["EFA", 26]],
	featsAdd: ["Skilled"],
	descriptionFull: "You've made a lifelong study of the lost and fallen cultures of the past, visiting their ruins, deciphering their written records, and examining their surviving masterworks. Perhaps you studied at Morgrave University or a similar institution, supplementing your time in the library with fieldwork amid ancient ruins in remote locations. Some archaeologists plunder the treasures of the past in search of wealth or fame, but most consider it their calling to learn from the past. In any case, the archaeologists of Eberron combine the qualities of learned historians with the grit of treasure hunters.",
};
BackgroundList["house agent"] = {
	regExpSearch: /^(?=.*house)(?=.*agent).*$/i,
	name: "House Agent",
	source: [["EFA", 26]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Charisma",
	skills: ["Investigation", "Persuasion"],
	toolProfs: [["An Artisan's Tools", 1]],
	gold: 20,
	equipleft: [
		["Artisan's tools (same as proficiency)", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Agent",
	// from Eberron: Rising from the Last War:
	traitsSourceString: "E:RLW 53",
	trait: [
		"I never let emotion complicate work.",
		"I'm always looking to improve efficiency.",
		"I share trivia about my house's business (medicine, ships, warforged).",
		"I hold myself and anyone I work with to extremely high standards.",
		"I never forget an insult made against myself or my house.",
		"I'm very excited and enthusiastic about everything my house does.",
		"I'm representing my house and take great pride in my personal appearance.",
		"I'm critical of monarchies and opposed to any restrictions on the houses.",
	],
	ideal: [
		"**Common Good**. My house serves a vital function, and its prosperity will help everyone. (Good)",
		"**Tradition**. I uphold traditions of my house and bring honor to my family. (Lawful)",
		"**Innovation**. Abandon old traditions and find better ways to do things. (Chaotic)",
		"**Power**. I want to ensure the prosperity of my house and wield its power myself. (Evil)",
		"**Discovery**. I want to learn all I can, both for my house and for my own curiosity. (Any)",
		"**Comfort**. I want to ensure that me and friends of mine enjoy the best things in life. (Any)",
	],
	bond: [
		"My house is my family, and I would do anything for my family.",
		"I love someone from another house, but the relationship is forbidden.",
		"Someone I love was killed by a rival faction within my house, and I will have revenge.",
		"I don't care about the house as a whole, but I would do anything for my old mentor.",
		"I believe my house needs to evolve to survive, and I need to lead that change.",
		"I'm determined to impress the leaders of my house, and to become a leader myself.",
	],
	flaw: [
		"I'm overly concerned with following established procedures and protocols.",
		"I'm obsessed with conspiracy theories and worried about secret societies and hidden demons.",
		"I believe that my house and bloodline makes me better than everyone else.",
		"I'm concealing a secret that could get me driven from my house.",
		"I have strong religious beliefs that aren't widespread in my house.",
		"I'm working for a hidden faction in my house that gives me secret assignments.",
	],
	extra: [
		"Select a House Agent Role",
		"Acquisition",
		"Investigation",
		"Research \u0026 Development",
		"Security",
		"Intimidation",
		"Exploration",
		"Negotiation",
		"Covert Operations",
	],
};
BackgroundFeatureList["house agent"] = {
	description: "I am connected to a dragonmarked house, by birth or as an employee, but I haven't (yet) manifested a dragonmark. I've earned my living doing the business of the house, serving as the hands, feet, and eyes of house leadership in the world. I might have old friends, mentors, and rivals in the house I serve, plus allies or enemies in other houses.",
	source: [["EFA", 26]],
	featsAdd: ["Lucky"],
	descriptionFull: "You are connected to one of the dragonmarked houses, but you haven't (yet) manifested a dragonmark. You might be a member of the family by birth or an employee of the house with no familial connection. You've earned your living by doing the business of the house, serving as the hands, feet, and eyes of house leadership in the world. You might have many old friends, mentors, and rivals in the house you serve, plus allies or enemies in other houses.",
};
BackgroundList["house cannith heir"] = {
	regExpSearch: /^(?=.*house)(?=.*cannith)(?=.*heir).*$/i,
	name: "House Cannith Heir",
	source: [["EFA", 27]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Intelligence",
	skills: ["Investigation", "Sleight of Hand"],
	toolProfs: [["An Artisan's Tools", 1]],
	gold: 17,
	equipleft: [
		["Artisan's tools (same as proficiency)", "", ""],
		["Crowbar", "", 5],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Pouch", 2, 1],
	],
	feature: "House Cannith Heir",
};
BackgroundFeatureList["house cannith heir"] = {
	description: "As a scion of House Cannith, I'm expected to contribute to the success of the house that creates the wonders of the modern world, through invention, scholarship, business, or diplomacy. The only thing that can stand in my and my house's way is the deep rift within it, between three barons claiming leadership. I have my preference who's the true head.",
	source: [["EFA", 27]],
	featsAdd: ["Mark of Making"],
	descriptionFull: "As a scion of House Cannith, you carry a proud legacy. Cannith creates wonders of the modern world, and you're expected to contribute to the ongoing success of the house through invention, scholarship, business, or diplomacy. The only thing that can stand in your way is the deep rift within your own house. The sooner the three barons sort out which of them is the true head of the house (and you, no doubt, have your preference), the sooner House Cannith can claim its rightful position of leadership among all the dragonmarked houses.",
};
BackgroundList["house deneith heir"] = {
	regExpSearch: /^(?=.*house)(?=.*deneith)(?=.*heir).*$/i,
	name: "House Deneith Heir",
	source: [["EFA", 27]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Wisdom",
	skills: ["Insight", "Perception"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 1,
	equipleft: [
		["Gaming set (same as proficiency)", "", ""],
		["Healer's kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Spear", "", 3],
		["Shortbow", "", 2],
		["Quiver, with:", "", 1],
		["- Arrows", 20, 0.05],
	],
	equip1stPage: {
		weapons: ["Spear", "Shortbow"],
		ammo: [["Arrows", 20]],
	},
	feature: "House Deneith Heir",
};
BackgroundFeatureList["house deneith heir"] = {
	description: "As an heir of House Deneith, I've been trained for combat, not to seek it out, but not to shy from it. I've learned duty, honor, and the laws that govern society. As I established my name in the house, I might have been a bodyguard, mercenary, or marshal hunting fugitives. Now I'm ready to claim my standing in the mightiest dragonmarked house.",
	source: [["EFA", 27]],
	featsAdd: ["Mark of Sentinel"],
	descriptionFull: "As an heir of House Deneith, you've been trained for combat\u2014not to seek it out, but not to shy from it either. You've learned the importance of duty, honor, and the laws used to govern society when duty and honor fail. As you established your name in the house, you might have worked as a bodyguard for some minor dignitary, as a mercenary, or as a marshal hunting fugitives. Now you're prepared to claim your rightful standing in the mightiest of the dragonmarked houses.",
};
BackgroundList["house ghallanda heir"] = {
	regExpSearch: /^(?=.*house)(?=.*ghallanda)(?=.*heir).*$/i,
	name: "House Ghallanda Heir",
	source: [["EFA", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Insight", "Persuasion"],
	toolProfs: ["Cook's Utensils"],
	gold: 26,
	equipleft: [
		["Cook's utensils", "", 8],
		["Iron pot", "", 10],
		["Lamp", "", 1],
		["Oil, flasks of", 5, 1],
		["Perfume", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Ghallanda Heir",
};
BackgroundFeatureList["house ghallanda heir"] = {
	description: "Thanks to House Ghallanda, I grew up with creature comforts, good drink, delicious food, and lively conversation. I might be a charming scion who loves a pleasant evening by the hearth, or a schemer who exploits trust and friendship to bend others to my will. I might adventure to learn other cuisines, expand my contacts, or earn enough to open my own inn.",
	source: [["EFA", 28]],
	featsAdd: ["Mark of Hospitality"],
	descriptionFull: "Thanks to your connections to House Ghallanda, you grew up accustomed to creature comforts, lively conversation, good drink, and delicious food. You might be a charming and witty scion of the house who loves nothing more than a pleasant evening beside a warm hearth. Or you could be a schemer who exploits bonds of trust and friendship to bend others to your will. You might pursue an adventuring career to master the cuisines of other cultures and ages, expand your network of useful contacts, or earn enough money to open your own inn.",
};
BackgroundList["house jorasco heir"] = {
	regExpSearch: /^(?=.*house)(?=.*jorasco)(?=.*heir).*$/i,
	name: "House Jorasco Heir",
	source: [["EFA", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Wisdom",
	skills: ["Medicine", "Stealth"],
	toolProfs: ["Herbalism Kit"],
	gold: 25,
	equipleft: [
		["Healer's kit", "", 3],
		["Herbalism kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Jorasco Heir",
};
BackgroundFeatureList["house jorasco heir"] = {
	description: "House Jorasco taught me ways to combat illness and injury, both magically and medically, and to ensure I'm always appropriately compensated for it, to guarantee the health and longevity of House Jorasco. I might be a kindly healer with no stomach for combat or a dispassionate specialist who knows exactly how to incapacitate or kill with precise strikes.",
	source: [["EFA", 28]],
	featsAdd: ["Mark of Healing"],
	descriptionFull: "House Jorasco teaches that illness and injury stalk the living like ghosts, robbing people of health and longevity. You've been taught ways to combat these scourges, both magically and medically. You're trained to use those skills in the service of others\u2014and to ascertain that you are always appropriately compensated for this service, ensuring the health and longevity of House Jorasco. You might be a kindly healer with no stomach for combat or a dispassionate specialist who knows exactly how to incapacitate or kill an enemy with precise strikes.",
};
BackgroundList["house kundarak heir"] = {
	regExpSearch: /^(?=.*house)(?=.*kundarak)(?=.*heir).*$/i,
	name: "House Kundarak Heir",
	source: [["EFA", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Intelligence",
	skills: ["Arcana", "Investigation"],
	toolProfs: ["Thieves' Tools"],
	gold: 10,
	equipleft: [
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Kundarak Heir",
};
BackgroundFeatureList["house kundarak heir"] = {
	description: "I take pride in my family's work of safeguarding the valuables of Khorvaire, and in my house's reputation for professionalism, honor, and order as a leader among the clans of the Mror Holds. I might uphold that reputation, place my own sense of honor over my family's, or I could rebel against the house's expectations and flout the demands of honor.",
	source: [["EFA", 29]],
	featsAdd: ["Mark of Warding"],
	descriptionFull: "As an heir of House Kundarak, you take great pride in your family and its work of safeguarding the valuables of Khorvaire. Your house has always been a leader among the clans of the Mror Holds. Though it has never held the crown, it has a reputation for professionalism, honor, and order. You might strive to uphold that reputation, you might place your own sense of honor over your family's, or you could rebel against the house's expectations and flout the demands of honor.",
};
BackgroundList["house lyrandar heir"] = {
	regExpSearch: /^(?=.*house)(?=.*lyrandar)(?=.*heir).*$/i,
	name: "House Lyrandar Heir",
	source: [["EFA", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Charisma",
	skills: ["Acrobatics", "Nature"],
	toolProfs: ["Navigator's Tools"],
	gold: 10,
	equipleft: [
		["Navigator's tools", "", 2],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Lyrandar Heir",
};
BackgroundFeatureList["house lyrandar heir"] = {
	description: "As an heir of House Lyrandar, the wind is my ally, the sea and sky my dominion. My house is on the ascendancy thanks to its airships. I might have spent my early career as a sailor, navigator, shipwright, airship crew member, or a member of the Raincallers' Guild. My house might send me to hunt pirates, search for magical technology, or salvage airships.",
	source: [["EFA", 29]],
	featsAdd: ["Mark of Storm"],
	descriptionFull: "As an heir of House Lyrandar, the wind is your ally, the sea and sky your dominion. Despite the devastation of the Last War, your house is on the ascendancy, buoyed by its mastery of the new airship technology. You might have spent your early career on the sea as a sailor or navigator; as a shipwright; or as a member of the Raincallers' Guild, manipulating the weather and assisting with irrigation and similar public works. Or you might have been among the first in your house to take to the skies as part of an airship crew. Service to the house might call you to hunt pirates in the Lhazaar Sea, to explore ancient ruins in search of magical technology to bind elemental forces, or to salvage a wrecked airship in the Mournland.",
};
BackgroundList["house medani heir"] = {
	regExpSearch: /^(?=.*house)(?=.*medani)(?=.*heir).*$/i,
	name: "House Medani Heir",
	source: [["EFA", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Wisdom",
	skills: ["Insight", "Investigation"],
	toolProfs: ["Disguise Kit"],
	gold: 10,
	equipleft: [
		["Disguise kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Medani Heir",
};
BackgroundFeatureList["house medani heir"] = {
	description: "As a member of House Medani, my life revolves around preventing others from engaging in subterfuge. I see the world as an intricate web of schemes, plots, and counterplots, and use instinct to predict threats to my clients and defend against them well before those threats can turn into danger. Making sure no one ever draws a blade is the Medani way.",
	source: [["EFA", 30]],
	featsAdd: ["Mark of Detection"],
	descriptionFull: "As a member of House Medani, your life revolves around subterfuge\u2014not engaging in it, but preventing others from doing so. You see the world around you as an intricate web of schemes, plots, and counterplots. Assessing the range of possibilities, you use instinct to predict threats to your clients and defend against them well before those threats can turn into danger. Defending against an assassin's blade is a job any Deneith sellsword or Tharashk enforcer can do\u2014making sure no one ever draws that blade is the Medani way.",
};
BackgroundList["house orien heir"] = {
	regExpSearch: /^(?=.*house)(?=.*orien)(?=.*heir).*$/i,
	name: "House Orien Heir",
	source: [["EFA", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Intelligence",
	skills: ["Acrobatics", "Athletics"],
	toolProfs: ["Cartographer's Tools"],
	gold: 18,
	equipleft: [
		["Cartographer's tools", "", 6],
		["Map or scroll case, with:", "", 1],
		["- Map", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Orien Heir",
};
BackgroundFeatureList["house orien heir"] = {
	description: "Before the Last War, House Orien's trade roads and lightning rails were the lifeblood of Khorvaire, but the war cut those arteries. Reestablishing routes across the Mournland is the house's top priority. Meanwhile, I can serve my house by finding missing couriers, recovering stolen goods, and troubleshooting disruptions to the lightning rail.",
	source: [["EFA", 30]],
	featsAdd: ["Mark of Passage"],
	descriptionFull: "Before the Last War, Orien's influence covered Khorvaire, and its trade roads and lightning rails were the lifeblood of a vibrant kingdom. But the war cut those arteries, leaving Galifar dead and House Orien bloodied. While the house's couriers and shippers still keep goods moving on both sides of the continent, finding a way to reestablish routes across the Mournland remains the house's top priority. In the meantime, Orien adventurers can serve their house by investigating missing couriers, recovering goods stolen from caravans, and troubleshooting disruptions to the lightning rail.",
};
BackgroundList["house phiarlan heir"] = {
	regExpSearch: /^(?=.*house)(?=.*phiarlan)(?=.*heir).*$/i,
	name: "House Phiarlan Heir",
	source: [["EFA", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Deception", "Stealth"],
	toolProfs: ["Disguise Kit"],
	gold: 10,
	equipleft: [
		["Disguise kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Phiarlan Heir",
};
BackgroundFeatureList["house phiarlan heir"] = {
	description: "Though I have seen wealth, fame, and beauty as a child of House Phiarlan, I consider knowledge (and the power it brings) the greatest treasure of all. I might pursue that power as an artist or performer, always alert for secrets even as I entertain the world. Or I might foster ties to the Serpentine Table, the secretive espionage arm of my house.",
	source: [["EFA", 31]],
	featsAdd: ["Mark of Shadow"],
	descriptionFull: "Though you have seen wealth, fame, and beauty as a child of House Phiarlan, you consider knowledge (and the power it brings) the greatest treasure of all. You might pursue that power as an artist or performer, always alert for secrets even as you regale the world with story, song, acrobatics, or art. Or you might foster ties to the secretive espionage arm of your house: the Serpentine Table.",
};
BackgroundList["house sivis heir"] = {
	regExpSearch: /^(?=.*house)(?=.*sivis)(?=.*heir).*$/i,
	name: "House Sivis Heir",
	source: [["EFA", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Intelligence, Wisdom, and Charisma",
	skills: ["History", "Perception"],
	toolProfs: ["Calligrapher's Supplies"],
	gold: 8,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Ink", "", ""],
		["Ink pen", 5, ""],
		["Paper, sheets of", 30, ""],
		["Parchment, sheets of", 9, ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Sivis Heir",
};
BackgroundFeatureList["house sivis heir"] = {
	description: "For nearly thirty centuries, my family has worked to " + (typePF ? "maintain" : "keep") + " order through communication, settling the disputes of sovereigns and helping the dragonmarked houses find their place. While the other houses fight for fame and recognition, House Sivis plays a long game of subtle influence behind the scenes, keeping order amid the chaos of unending intrigue.",
	source: [["EFA", 31]],
	featsAdd: ["Mark of Scribing"],
	descriptionFull: "For nearly thirty centuries, your family has worked to maintain order. Communication is the cord that binds civilization together, and your ancestors settled the disputes of sovereigns and helped the dragonmarked houses find a place in the world. Few people realize the influence House Sivis has had on the shape of the modern age\u2014just as few know how often a royal adviser holds more power than the actual ruler. While the other dragonmarked houses fight for fame and recognition, House Sivis plays a long game of subtle influence behind the scenes, keeping order amid the chaos of unending intrigue.",
};
BackgroundList["house tharashk heir"] = {
	regExpSearch: /^(?=.*house)(?=.*tharashk)(?=.*heir).*$/i,
	name: "House Tharashk Heir",
	source: [["EFA", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Wisdom",
	skills: ["Perception", "Survival"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 2,
	equipleft: [
		["Climber's kit", "", 12],
		["Gaming set (same as proficiency)", "", ""],
		["Hunting trap", "", 25],
		["Manacles", "", 6],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Tharashk Heir",
};
BackgroundFeatureList["house tharashk heir"] = {
	description: "In House Tharashk, I learned self-reliance early on. What my young house lacks in resources, it makes up for in spirit and determination. Tharashk has a destiny to fulfill, and I have a part in it. In combat and social interaction, I have learned to play the role of the hunter: study my enemies, exploit their weaknesses, and do whatever it takes to achieve victory.",
	source: [["EFA", 32]],
	featsAdd: ["Mark of Finding"],
	descriptionFull: "Heirs of other houses lead lives of luxury, but in House Tharashk you learned self-reliance from an early age. What your young house lacks in resources, it makes up for in spirit and determination. Tharashk has a destiny to fulfill, and you have a part in it. Whether in combat or in social interaction, you have learned to play the role of the hunter: study your enemies, exploit their weaknesses, and do whatever it takes to achieve victory.",
};
BackgroundList["house thuranni heir"] = {
	regExpSearch: /^(?=.*house)(?=.*thuranni)(?=.*heir).*$/i,
	name: "House Thuranni Heir",
	source: [["EFA", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Charisma",
	skills: ["Performance", "Stealth"],
	toolProfs: [["A Musical Instrument", 1]],
	gold: 13,
	equipleft: [
		["Costume", "", 4],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Musical instrument (same as proficiency)", "", ""],
	],
	feature: "House Thuranni Heir",
};
BackgroundFeatureList["house thuranni heir"] = {
	description: "Given House Thuranni's short history and focus on espionage, its leaders expect me to further the interests of the house at every opportunity, and my every move has been watched closely. Not every heir must spy for its elders, but even the house's most insular artisans must keep up with current politics and pass on or collect information when asked.",
	source: [["EFA", 32]],
	featsAdd: ["Mark of Shadow"],
	descriptionFull: "Given House Thuranni's short history and focus on espionage, its leaders expect you to further the interests of the house at every opportunity. During the house's formative years as an independent entity, every move you make has been watched closely. This isn't to say that every Thuranni heir must actively spy at the behest of house elders. But even the house's most insular artists and artisans must keep up with current political events and pass on or collect information when asked.",
};
BackgroundList["house vadalis heir"] = {
	regExpSearch: /^(?=.*house)(?=.*vadalis)(?=.*heir).*$/i,
	name: "House Vadalis Heir",
	source: [["EFA", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Wisdom, and Charisma",
	skills: ["Animal Handling", "Nature"],
	toolProfs: ["Herbalism Kit"],
	gold: 29,
	equipleft: [
		["Herbalism kit", "", 3],
		["Net", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Vadalis Heir",
};
BackgroundFeatureList["house vadalis heir"] = {
	description: "I have grown up with respect for both family and nature. I understand the culture of the Five Nations, but don't get drawn into its games of ambition and status. I know the beauty, power, and miracles inherent in life, and my insights into the natural world let me see through the lies of city folk without letting on how much their subterfuge I recognize.",
	source: [["EFA", 33]],
	featsAdd: ["Mark of Handling"],
	descriptionFull: "You have grown up with respect for both family and nature. You understand the culture of the Five Nations, but you don't get drawn into the games of ambition and status that others play. You know the beauty and power inherent in life, the mysteries of birth and death, and the miracles that happen in between. Your insights into the natural world allow you to see through the lies and deception of city folk\u2014and never let on how much of their subterfuge you recognize.",
};
BackgroundList["inquisitive"] = {
	regExpSearch: /inquisitive/i,
	name: "Inquisitive",
	source: [["EFA", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Charisma",
	skills: ["Insight", "Investigation"],
	toolProfs: ["Thieves' Tools"],
	gold: 10,
	equipleft: [
		["Bullseye lantern", "", 2],
		["Crowbar", "", 5],
		["Oil, flasks of", 10, 1],
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Inquisitive",
};
BackgroundFeatureList["inquisitive"] = {
	description: "Fueled by a boundless curiosity, I have honed my talents of investigation and deduction to explore mysteries, unearth corruption and conspiracies, find missing people, recover stolen goods, and solve crimes. I might have worked freelance, for an inquisitive agency (perhaps licensed by House Medani or Tharashk), for a police force, or reported for a broadsheet.",
	source: [["EFA", 33]],
	featsAdd: ["Alert"],
	descriptionFull: "You have honed your talents of investigation and deduction\u2014fueled by a boundless curiosity\u2014to explore mysteries, find missing people, recover stolen goods, unearth corruption and conspiracies, and solve crimes. As an inquisitive, you might have pursued freelance work, signed on with an inquisitive agency (perhaps one licensed by a dragonmarked house such as Medani or Tharashk), reported for a broadsheet, or worked for a police force.",
};

// Species
RaceList["changeling"] = {
	regExpSearch: /changeling/i,
	name: "Changeling",
	source: [["EFA", 34]],
	plural: "Changelings",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	skillstxt: "Choose 2: Deception, Insight, Intimidation, Performance, or Persuasion",
	action: [["action", "Shape-Shift"]],
	trait: [
		"**Changeling** (Fey creature type)",
		"##\u25C6 Changeling Instincts##. I gain proficiency in two skills, chosen from Deception, Insight, Intimidation, Performance, or Persuasion.",
		"##\u25C6 Shape-Shifter##. As an action, I can change my appearance and voice, including coloration, hair, sex, height, weight, and size (Medium or Small). I can look like another species, but not like someone I've never seen, and must keep my arrangement of limbs. My gear doesn't change. While shape-shifted, I have Advantage on Charisma checks. I " + (typePF ? "can revert back" : "revert") + " as an action.",
	],
	descriptionFull: [
		"***Changeling Instincts***. Thanks to your connection to the fey realm, you gain proficiency in two of the following skills of your choice: Deception, Insight, Intimidation, Performance, or Persuasion.",
		"***Shape-Shifter***. As an action, you can shape-shift to change your appearance and your voice. You determine the specifics of the changes, including your coloration, hair length, and sex. You can also adjust your height and weight and can change your size between Medium and Small. You can make yourself appear as a member of another playable species, though none of your game statistics change. You can't duplicate the appearance of an individual you've never seen, and you must adopt a form that has the same basic arrangement of limbs that you have. This trait doesn't change your clothing and equipment.",
		"While shape-shifted with this trait, you have Advantage on Charisma checks.",
		"You stay in the new form until you take an action to revert to your true form.",
	],
	// from ERftLW
	age: " mature slightly faster than humans but share a similar lifespan, typically a century or less. While a changeling can transform to conceal their age, the effects of aging affect them similarly to humans",
	height: " are about 2-4 ft (small) or 5-6 ft (medium) tall (5'1\" + 2d4\")",
	weight: " weigh around 140 lb (115 + 2d4 \xD7 2d4 lb)",
	heightMetric: " are about 60-120 cm (small) or 150-180 cm (medium) tall (155 + 5d4 cm)",
	weightMetric: " weigh around 65 kg (52 + 5d4 \xD7 4d4 / 10 kg)",
};
RaceList["kalashtar"] = {
	regExpSearch: /kalashtar/i,
	name: "Kalashtar",
	source: [["EFA", 35]],
	plural: "Kalashtar",
	size: 3,
	speed: { walk: { spd: 30, enc: 20 } },
	dmgres: ["Psychic"],
	advantages: [["Wisdom", true], ["Charisma", true]],
	savetxt: {
		text: ["**Adv on** Wis and Cha saves"],
		immune: ["Being targeted by *Dream*"],
	},
	action: [["action", "Mind Link (give/end)"]],
	trait: [
		"**Kalashtar** (Aberration creature type)",
		"##\u25C6 Dual Mind##. I have Advantage on Wisdom and Charisma saving throws.",
		"##\u25C6 Mental Discipline##. I have Resistance to Psychic damage.",
		"##\u25C6 Mind Link##. I have telepathy (10 ft \xD7 my level). As a Magic action, I can let a creature I talk to telepathically reply in kind for 1 hour or until I end it as a Magic action.",
		"##\u25C6 Severed from Dreams##. The *Dream* spell can't target me. After a Long Rest, I gain a skill proficiency of my choice until my next Long Rest.",
	],
	descriptionFull: [
		"***Dual Mind***. You have Advantage on Wisdom and Charisma saving throws.",
		"***Mental Discipline***. You have Resistance to Psychic damage.",
		"***Mind Link***. You have telepathy with a range in feet equal to 10 times your level. When you're using this trait to speak telepathically to a creature, you can take a Magic action to give that creature the ability to speak telepathically with you for 1 hour or until you take another Magic action to end this effect.",
		"***Severed from Dreams***. You can't be the target of the *Dream* spell. In addition, when you finish a Long Rest, you gain proficiency in one skill of your choice. This proficiency lasts until you finish another Long Rest.",
	],
	changeeval: function (lvl, chc) {
		if (lvl[0]) processVision(false, "Kalashtar: Mind Link", [["Telepathy", lvl[0] * 10]]);
		if (lvl[1]) processVision(true,  "Kalashtar: Mind Link", [["Telepathy", lvl[1] * 10]]);
	},
	// from ERftLW
	age: " reach adulthood in their late teens and live less than 100 years",
	height: " are about 6-7 ft tall (5'4\" + 2d6\")",
	weight: " weigh around 145 lb (110 + 2d6 \xD7 1d6 lb)",
	heightMetric: " are about 165-190 cm tall (160 + 5d6 cm)",
	weightMetric: " weigh around 65 kg (50 + 5d6 \xD7 2d6 / 10 kg)",
};
RaceList["half-elf-khoravar"] = {
	regExpSearch: /half.el[fv]|khoravar/i,
	name: "Khoravar",
	source: [["EFA", 36]],
	plural: "Khoravar",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	savetxt: { adv_vs: ["Charmed"] },
	skillstxt: "Choose 1 skill or tool proficiency; I can replace it with another after a Long Rest",
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Fey Gift",
		level: [0, 0],
		"class": ["cleric", "druid", "wizard"],
		selection: ["friends"],
	}],
	trait: [
		"**Khoravar**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saves to avoid" + (typePF ? "/end" : " or end being") + " Charmed.",
		"##\u25C6 Fey Gift##. I know *Friends* and can replace it with another Cleric, Druid, or Wizard cantrip after a Long Rest. Int, Wis, or Cha is my spellcasting ability for it (choose one).",
		"##\u25C6 Lethargy Resilience##. When I fail a save to avoid or end being Unconscious, I can succeed instead. Once used, I can't do so again until I finish 1d4 Long Rests.",
		"##\u25C6 Skill Versatility##. I gain one skill or tool proficiency, which I can change after a Long Rest.",
	],
	features: {
		"lethargy resilience": {
			name: "Lethargy Resilience",
			minlevel: 1,
			usages: 1,
			recovery: "1d4 LR",
		},
	},
	descriptionFull: [
		"***Darkvision***. You have Darkvision with a range of 60 feet.",
		"***Fey Ancestry***. You have Advantage on saving throws you make to avoid or end the Charmed condition.",
		"***Fey Gift***. You know the *Friends* cantrip. Whenever you finish a Long Rest, you can replace that cantrip with a different cantrip from the Cleric, Druid, or Wizard spell list. Intelligence, Wisdom, or Charisma is your spellcasting ability for it (choose the ability when you select this species).",
		"***Lethargy Resilience***. When you fail a saving throw to avoid or end the Unconscious condition, you can succeed instead. Once you use this trait, you can't do so again until you finish 1d4 Long Rests.",
		"***Skill Versatility***. You gain proficiency in one skill or with one tool of your choice. Whenever you finish a Long Rest, you can replace it with another skill or tool proficiency.",
	],
	// from PHB half-elf:
	age: " reach adulthood around age 20 and often live over 180 years",
	height: " are about 5-6 ft tall (4'9\" + 2d8\")",
	weight: " weigh around 155 lb (110 + 2d8 \xD7 2d4 lb)",
	heightMetric: " are about 150-185 cm tall (145 + 5d8 cm)",
	weightMetric: " weigh around 70 kg (50 + 5d8 \xD7 4d4 / 10 kg)",
};
RaceList["shifter"] = {
	regExpSearch: /shifter/i,
	name: "Shifter",
	source: [["EFA", 37]],
	plural: "Shifters",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	skillstxt: "Choose 1: Acrobatics, Athletics, Intimidation, or Survival",
	vision: [["Darkvision", 60]],
	trait: [ // Just for the variants to reference
		"##\u25C6 Bestial Instincts##. I gain proficiency in Acrobatics, Athletics, Intimidation, or Survival.",
	],
	variants: [], // filled by the AddSubRace() below, and without a "basic" variant, as an option has to be chosen
	features: {
		"shifting": {
			name: "Shift",
			minlevel: 1,
			usages: "Proficiency Bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "Long Rest",
			action: [["bonus action", " (start/end)"]],
			additional: ProficiencyBonusList.map(function (n) { return 2 * n + " Temp HP"; }),
		},
	},
	descriptionFull: [
		"***Bestial Instincts***. Channeling the beast within, you gain proficiency in one of the following skills of your choice: Acrobatics, Athletics, Intimidation, or Survival.",
		"***Darkvision***. You have Darkvision with a range of 60 feet.",
		"***Shifting***. As a Bonus Action, you can shape-shift to assume a more bestial appearance. This transformation lasts for 1 minute or until you revert to your normal appearance as a Bonus Action. When you shift, you gain Temporary Hit Points equal to 2 times your Proficiency Bonus. You can shift a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
		"Whenever you shift, you gain the benefit of one of the following options (choose when you select this species)",
		" \u2022 **Beasthide**. You gain 1d6 additional Temporary Hit Points. While shifted, you have a +1 bonus to your Armor Class.",
		" \u2022 **Longtooth**. When you shift and as a Bonus Action on your other turns while shifted, you can use your elongated fangs to make an Unarmed Strike. If you hit with this Unarmed Strike and deal damage, you can deal Piercing damage equal to 1d6 plus your Strength modifier, instead of the normal damage of an Unarmed Strike.",
		" \u2022 **Swiftstride**. While you are shifted, your Speed increases by 10 feet. Additionally, you can move up to 10 feet as a Reaction when a creature ends its turn within 5 feet of you. This reactive movement doesn't provoke Opportunity Attacks.",
		" \u2022 **Wildhunt**. While shifted, you have Advantage on Wisdom checks. Additionally, no creature within 30 feet of you can have Advantage on an attack roll against you unless you have the Incapacitated condition.",
	],
	// from ERftLW
	age: " reach young adulthood at age 10 and rarely live over 70",
	height: " are about 2-4 ft (small) or 4-7 ft (medium) tall (4'6\" + 2d8\")",
	weight: " weigh around 135 lb (90 + 2d8 \xD7 2d4 lb)",
	heightMetric: " are about 60-120 cm (small) or 140-180 cm (medium) tall (137 + 5d8 cm)",
	weightMetric: " weigh around 65 kg (40 + 5d8 \xD7 4d4 / 10 kg)",
};
AddSubRace("shifter", "beasthide", {
	regExpSearch: /^(?=.*shifter)(?=.*beast)(?=.*hide).*$/i,
	sortname: "Beasthide Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Beasthide Shifter**",
		"##\u25C6 Beasthide Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift a number of times equal to my Proficiency Bonus, and I regain all expended uses when I finish a Long Rest. When I shift, I gain Temporary Hit Points equal to 1d6 + 2 times my Proficiency Bonus. While shifted, I have " + (typePF ? "+1 AC." : "a +1 bonus to AC."),
	].concat(RaceList.shifter.trait),
	features: {
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Beasthide Shift",
			additional: ProficiencyBonusList.map(function (n) {
				return "1d6+" + 2 * n + " Temp HP";
			}),
		}),
	},
}, true);
AddSubRace("shifter", "longtooth", {
	regExpSearch: /^(?=.*shifter)(?=.*long)(?=.*(tooth|teeth)).*$/i,
	sortname: "Longtooth Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Longtooth Shifter**",
		"##\u25C6 Longtooth Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift a number of times equal to my Proficiency Bonus per Long Rest. When I shift, I gain Temporary Hit Points equal to 2 times my Proficiency Bonus. When I shift and as a Bonus Action while shifted, I can make an Unarmed Strike with my fangs that deals 1d6 Piercing damage.",
	].concat(RaceList.shifter.trait),
	features: {
		"longtooth": {
			name: "Longtooth Fangs",
			minlevel: 1,
			action: [["bonus action", ""]],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*long)(?=.*(tooth|teeth|fang)).*$/i,
				name: "Longtooth Fangs",
				source: [["EFA", 37]],
				damage: [1, 6, "piercing"],
				description: "Only as a Bonus Action while shifted",
				selectNow: true,
			}],
		},
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Longtooth Shift",
		}),
	},
}, true);
AddSubRace("shifter", "swiftstride", {
	regExpSearch: /^(?=.*shifter)(?=.*swift)(?=.*stride).*$/i,
	sortname: "Swiftstride Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Swiftstride Shifter**",
		"##\u25C6 Swiftstride Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift my Proficiency Bonus times per Long Rest. When I shift, I gain Temporary Hit Points equal to 2 times my Proficiency Bonus. While shifted, I have +10 ft Speed, and as a Reaction when a creature ends its turn within 5 ft of me, I can move 10 ft without provoking Opportunity Attacks.",
	].concat(RaceList.shifter.trait),
	action: [["reaction", "Swiftstride (move 10 ft if shifted)"]],
	features: {
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Swiftstride Shift",
		}),
	},
}, true);
AddSubRace("shifter", "wildhunt", {
	regExpSearch: /^(?=.*shifter)(?=.*wild)(?=.*hunt).*$/i,
	sortname: "Wildhunt Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Wildhunt Shifter**",
		"##\u25C6 Wildhunt Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift my Proficiency Bonus times per Long Rest. When I shift, I gain Temporary Hit Points equal to 2 times my Proficiency Bonus. While shifted, I have Advantage on Wisdom checks, and no one within 30 ft of me can have Advantage on attacks against me unless I'm Incapacitated.",
	].concat(RaceList.shifter.trait),
	features: {
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Wildhunt Shift",
		}),
	},
}, true);
RaceList["warforged"] = {
	regExpSearch: /warforged/i,
	name: "Warforged",
	source: [["EFA", 38]],
	plural: "Warforged",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	skillstxt: "Choose any 1 skill",
	toolProfs: [["Any Tool", 1]],
	dmgres: ["Poison"],
	savetxt: {
		immune: ["Sleep magic"],
		adv_vs: ["Poisoned"],
	},
	extraAC: [{ mod: 1, text: "I gain a +1 bonus to Armor Class." }],
	trait: [
		"**Warforged** (Construct creature type)",
		"##\u25C6 Construct Resilience##. I have Resistance to Poison " + (typePF ? "damage " : "") + "and Advantage on " + (typePF ? "saving throws against being" : "saves against") + " Poisoned.",
		"##\u25C6 Integrated Protection##. I have +1 AC and " + (typePF ? "armor that I have donned" : "my armor") + " can't be removed against my will" + (typePF ? " while I'm alive." : "."),
		"##\u25C6 Sentry's Rest##. I don't need sleep and magic can't make me sleep. I can Long Rest in 6 hours of inactivity, " + (typePF ? "inert but conscious." : "in a motionless state where I appear inert but remain conscious."),
		"##\u25C6 Specialized Design##. I gain one skill and one tool proficiency" + (typePF ? "." : " of my choice."),
		"##\u25C6 Tireless##. I don't gain Exhaustion from dehydration, malnutrition, or suffocation.",
	],
	descriptionFull: [
		"***Construct Resilience***. You have Resistance to Poison damage. You also have Advantage on saving throws to avoid or end the Poisoned condition.",
		"***Integrated Protection***. You gain a +1 bonus to your Armor Class. In addition, armor you have donned can't be removed against your will while you're alive.",
		"***Sentry's Rest***. You don't need to sleep, and magic can't put you to sleep. You can finish a Long Rest in 6 hours if you spend those hours in an inactive, motionless state. During this time, you appear inert but remain conscious.",
		"***Specialized Design***. You gain one skill proficiency and one tool proficiency of your choice.",
		"***Tireless***. You don't gain Exhaustion levels from dehydration, malnutrition, or suffocation.",
	],
	// from ERftLW
	age: " typical are between two and thirty years old. The maximum warforged lifespan remains a mystery; so far, warforged have shown no signs of deterioration due to age. Warforged are immune to magical aging effects.",
	height: " are about 3-4 ft (small) or 6-8 ft (medium) tall (5'10\" + 2d6\")",
	weight: " weigh around 300 lb (270 + 2d6 \xD7 4 lb)",
	heightMetric: " are about 90-120 cm (small) or 185-210 cm (medium) tall (178 + 5d6 cm)",
	weightMetric: " weigh around 135 kg (125 + 5d6 \xD7 8 / 10 kg)",
};

// Feats - Dragonmark
EFA_functions = {
	// Prerequisite of the Dragonmark feats: the character can't have another Dragonmark feat
	noOtherDragonmark: function (sFeatKey) {
		for (var i = 0; i < CurrentFeats.known.length; i++) {
			var sKey = CurrentFeats.known[i];
			if (sKey && sKey !== sFeatKey && FeatsList[sKey] && /dragonmark/i.test(FeatsList[sKey].type)) return false;
		}
		return true;
	},
	// Processing the Spells of the Mark from Dragonmark feats in calcChanges.spellList
	applySpellsOfTheMark: function (sFeatKey, spList, spName, spType) {
		// If the Potent Dragonmark feat is present, the spells will be always prepared, so don't add them to anything but a bonus list
		var isBonusList = spType.indexOf("bonus") !== -1;
		if (!isBonusList && CurrentFeats.known.indexOf("potent dragonmark") !== -1) return;
		// Test if a list of spells is found
		var oFeat = FeatsList[sFeatKey];
		if (!oFeat || !oFeat.spellsOfTheMark) return;
		// Don't add if this is not a class spell list, a list of spells is already given, or this is for psionics
		var oCast = CurrentSpells[spName];
		if (!oCast || !ClassList[spName] || !oCast.factor || !oCast.list || spList.spells || spList.psionic) return;
		// If this is an 'Bonus spell', also test if it uses the class' spell list or not
		if (isBonusList && (!spList["class"] || (spList["class"].indexOf(spName) === -1 && spName !== "fighter" && spName !== "rogue"))) return;
		// Add the spells to the ones that can be selected
		spList.extraspells = spList.extraspells.concat(oFeat.spellsOfTheMark);
	},
};
FeatsList["aberrant dragonmark"] = {
	name: "Aberrant Dragonmark",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("aberrant dragonmark"); },
	description: typePF ? "##Fortitude (1/LR)##. As a Reaction when I fail Con save, add +1d4. ##Magic##. Sorcerer cantrip \x26 level 1 spell. Spell is always prepared and 1/SR cast without spell slot. ##Surge##. When I cast this spell, I can expend and roll 1 HD. Even: gain roll as Temp HP. Odd: deal roll Force damage to a creature in 30 ft (or me if none in range)." :
		"##Fortitude (1/LR)##. As a Reaction when I fail a Con save, I can add +1d4. ##Magic##. I know a Sorcerer cantrip and level 1 spell, which is always prepared and I can cast it without a spell slot 1/SR. ##Surge##. When I cast this spell, I can expend and roll 1 HD. Even: gain roll as Temp HP. Odd: deal roll Force damage to a creature within 30 ft (or to me if none in range).",
	descriptionFull: [
		"You gain the following benefits.",
		"***Aberrant Fortitude***. When you fail a Constitution saving throw, you can take a Reaction to roll 1d4 and add the number rolled to the save, potentially turning the failure into a success. Once you've used this benefit, you can't use it again until you finish a Long Rest.",
		"***Aberrant Magic***. You know one cantrip of your choice from the Sorcerer spell list. Also, choose a level 1 spell from that spell list. You always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Short or Long Rest. You can also cast this spell using any spell slots you have. Constitution is your spellcasting ability for this spell.",
		"***Aberrant Surge***. When you cast the level 1 spell from this feat, you can expend one of your Hit Point Dice and roll it. If you roll an even number, you gain a number of Temporary Hit Points equal to the number rolled. If you roll an odd number, one creature within 30 feet of you (not including you) takes Force damage equal to the number rolled. If no other creatures are in range, you take the damage.",
	],
	extraLimitedFeatures: [{
		name: "Aberrant Fortitude",
		usages: 1,
		recovery: "Long Rest",
		additional: "1d4",
	}],
	action: [["reaction", "Aberrant Fortitude"]],
	spellcastingAbility: 3,
	spellcastingBonus: [{
		name: "Sorcerer Cantrip",
		level: [0, 0],
		"class": ["sorcerer"],
	}, {
		name: "level 1 Sorcerer spell",
		level: [1, 1],
		"class": ["sorcerer"],
		firstCol: "oncesr+markedbox",
	}],
	removeeval: function () { RemoveFeat("Greater Aberrant Mark"); },
};
FeatsList["mark of detection"] = {
	name: "Mark of Detection",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of detection"); },
	description: "##Deductive Intuition##. I add +1d4 to " + (typePF ? "Int" : "Intelligence") + " (Investigation) and " + (typePF ? "Wis" : "Wisdom") + " (Insight) checks. ##Magical Detection##. I always have *Detect Magic* and *Detect Poison and Disease* prepared, and from level 3 also *See Invisibility*. I can cast each once per Long Rest without a spell slot. ##Spells of the Mark##. Add to my class spell lists.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Deductive Intuition***. When you make an Intelligence (Investigation) or Wisdom (Insight) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Magical Detection***. You always have the *Detect Magic* and *Detect Poison and Disease* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast these spells using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"When you reach character level 3, you also always have the *See Invisibility* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Detection Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Detect Evil and Good*, *Identify*"],
			["2", "*Detect Thoughts*, *Find Traps*"],
			["3", "*Clairvoyance*, *Nondetection*"],
			["4", "*Arcane Eye*, *Divination*"],
			["5", "*Legend Lore*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["detect magic", "detect poison and disease"],
		selection: ["detect magic", "detect poison and disease"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["see invisibility"],
		selection: ["see invisibility"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["detect evil and good", "identify", "detect thoughts", "find traps", "clairvoyance", "nondetection", "arcane eye", "divination", "legend lore"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of detection", spList, spName, spType);
			},
			"My Mark of Detection adds extra spells to the spell list(s) of my spellcasting class(es): *Detect Evil and Good*, *Identify*, *Detect Thoughts*, *Find Traps*, *Clairvoyance*, *Nondetection*, *Arcane Eye*, *Divination*, and *Legend Lore*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Detection"); },
};
FeatsList["mark of finding"] = {
	name: "Mark of Finding",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of finding"); },
	description: [
		"##Hunter's Intuition##. I can add +1d4 to Wisdom (Perception or Survival) checks.",
		"##Finder's Magic##. I always have *Hunter's Mark* prepared, and from level 3 also *Locate Object*. I can cast each once per Long Rest without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Hunter's Intuition***. When you make a Wisdom (Perception or Survival) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Finder's Magic***. You always have the *Hunter's Mark* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Locate Object* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Finding Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Faerie Fire*, *Longstrider*"],
			["2", "*Locate Animals or Plants*, *Mind Spike*"],
			["3", "*Clairvoyance*, *Speak with Plants*"],
			["4", "*Divination*, *Locate Creature*"],
			["5", "*Commune with Nature*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["hunter's mark"],
		selection: ["hunter's mark"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["locate object"],
		selection: ["locate object"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["faerie fire", "longstrider", "locate animals or plants", "mind spike", "clairvoyance", "speak with plants", "divination", "locate creature", "commune with nature"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of finding", spList, spName, spType);
			},
			"My Mark of Finding adds extra spells to the spell list(s) of my spellcasting class(es): *Faerie Fire*, *Longstrider*, *Locate Animals or Plants*, *Mind Spike*, *Clairvoyance*, *Speak with Plants*, *Divination*, *Locate Creature*, and *Commune with Nature*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Finding"); },
};
FeatsList["mark of handling"] = {
	name: "Mark of Handling",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of handling"); },
	description: "##Wild Intuition##. I add +1d4 to " + (typePF ? "Int" : "Intelligence") + " (Nature) and " + (typePF ? "Wis" : "Wisdom") + " (Animal Handling) checks. ##Primal Connection##. I always have *Animal Friendship* and *Speak with Animals* prepared. I can cast each " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot. From level 3, they can target a " + (typePF ? "Int \u22643 Monstrosity" : "Monstrosity with Intelligence 3 or less") + ". ##Spells of the Mark##. Add to my class spell lists.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Wild Intuition***. When you make an Intelligence (Nature) or Wisdom (Animal Handling) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Primal Connection***. You always have the *Animal Friendship* and *Speak with Animals* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast these spells using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Monstrous Connections***. When you reach character level 3, you can target a Monstrosity when you cast *Animal Friendship* or *Speak with Animals* if the creature's Intelligence score is 3 or lower.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Handling Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Command*, *Find Familiar*"],
			["2", "*Beast Sense*, *Calm Emotions*"],
			["3", "*Beacon of Hope*, *Conjure Animals*"],
			["4", "*Aura of Life*, *Dominate Beast*"],
			["5", "*Awaken*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["animal friendship", "speak with animals"],
		selection: ["animal friendship", "speak with animals"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["command", "find familiar", "beast sense", "calm emotions", "beacon of hope", "conjure animals", "aura of life", "dominate beast", "awaken"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of handling", spList, spName, spType);
			},
			"My Mark of Handling adds extra spells to the spell list(s) of my spellcasting class(es): *Command*, *Find Familiar*, *Beast Sense*, *Calm Emotions*, *Beacon of Hope*, *Conjure Animals*, *Aura of Life*, *Dominate Beast*, and *Awaken*.",
		],
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (classes.totallevel >= 3 && (spellKey === "animal friendship" || spellKey === "speak with animals") && spellObj.description === SpellsList[spellKey].description) {
					switch (spellKey) {
						case "animal friendship":
							spellObj.description = "1+1/SL Beast or Int \u22643 Monstrosity save or Charmed; ends if it is damaged by me or my allies";
							return true;
						case "speak with animals":
							spellObj.description = "Talk with Beasts and Int \u22643 Monstrosities; get info on locations/monsters/recent sights; can Influence";
							return true;
					}
				}
			},
			"When I reach character level 3, I can target a Monstrosity when I cast *Animal Friendship* or *Speak with Animals* if the creature's Intelligence score is 3 or lower.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Handling"); },
};
FeatsList["mark of healing"] = {
	name: "Mark of Healing",
	source: [["EFA", 40]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of healing"); },
	description: [
		"##Medical Intuition##. I add +1d4 to Wisdom (Medicine) checks and checks with a Herbalism Kit.",
		"##Healing Touch##. I always have *Cure Wounds* prepared, and from level 3 also *Lesser Restoration*. I can cast each once per Long Rest without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Medical Intuition***. When you make a Wisdom (Medicine) check or an ability check using a Herbalism Kit, you can roll 1d4 and add the number rolled to the ability check.",
		"***Healing Touch***. You always have the *Cure Wounds* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Lesser Restoration* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Healing Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*False Life*, *Healing Word*"],
			["2", "*Arcane Vigor*, *Prayer of Healing*"],
			["3", "*Aura of Vitality*, *Mass Healing Word*"],
			["4", "*Aura of Life*, *Aura of Purity*"],
			["5", "*Greater Restoration*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["cure wounds"],
		selection: ["cure wounds"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["lesser restoration"],
		selection: ["lesser restoration"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["false life", "healing word", "arcane vigor", "prayer of healing", "aura of vitality", "mass healing word", "aura of life", "aura of purity", "greater restoration"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of healing", spList, spName, spType);
			},
			"My Mark of Healing adds extra spells to the spell list(s) of my spellcasting class(es): *False Life*, *Healing Word*, *Arcane Vigor*, *Prayer of Healing*, *Aura of Vitality*, *Mass Healing Word*, *Aura of Life*, *Aura of Purity*, and *Greater Restoration*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Healing"); },
};
FeatsList["mark of hospitality"] = {
	name: "Mark of Hospitality",
	source: [["EFA", 40]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of hospitality"); },
	description: (typePF ? "##Spells of the Mark##. Add to my class spell lists. " : "") + "##Ever Hospitable##. I add +1d4 to " + (typePF ? "Cha" : "Charisma") + " (Persuasion) checks and checks with Brewer's Supplies or Cook's Utensils. ##Innkeeper's Magic##. I always have *Purify Food and Drink* and *Unseen Servant* prepared, and " + (typePF ? "at" : "from") + " level 3 also *Calm Emotions*. I can cast each " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot." + (typePF ? "" : " ##Spells of the Mark##. Add to my class spell lists."),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ever Hospitable***. When you make a Charisma (Persuasion) check or an ability check using Brewer's Supplies or Cook's Utensils, you can roll 1d4 and add the number rolled to the ability check.",
		"***Innkeeper's Magic***. You always have the *Purify Food and Drink* and *Unseen Servant* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast these spells using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Calm Emotions* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Hospitality Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Goodberry*, *Sleep*"],
			["2", "*Aid*, *Enhance Ability*"],
			["3", "*Create Food and Water*, *Leomund's Tiny Hut*"],
			["4", "*Aura of Purity*, *Mordenkainen's Private Sanctum*"],
			["5", "*Hallow*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["purify food and drink", "unseen servant"],
		selection: ["purify food and drink", "unseen servant"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["calm emotions"],
		selection: ["calm emotions"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["goodberry", "sleep", "aid", "enhance ability", "create food and water", "leomund's tiny hut", "aura of purity", "mordenkainen's private sanctum", "hallow"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of hospitality", spList, spName, spType);
			},
			"My Mark of Hospitality adds extra spells to the spell list(s) of my spellcasting class(es): *Goodberry*, *Sleep*, *Aid*, *Enhance Ability*, *Create Food and Water*, *Leomund's Tiny Hut*, *Aura of Purity*, *Mordenkainen's Private Sanctum*, and *Hallow*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Hospitality"); },
};
FeatsList["mark of making"] = {
	name: "Mark of Making",
	source: [["EFA", 40]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of making"); },
	description: [
		"##Artisan's Intuition##. I add +1d4 to " + (typePF ? "Intelligence" : "Int") + " (Arcana) checks and checks with Artisan's Tools.",
		"##Spellsmith##. I know the *Mending* cantrip. I always have *Magic Weapon* prepared, which I can cast " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Artisan's Intuition***. When you make an Intelligence (Arcana) check or an ability check using Artisan's Tools, you can roll 1d4 and add the number rolled to the ability check.",
		"***Spellsmith***. You know the *Mending* cantrip. You also always have the *Magic Weapon* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Making Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Identify*, *Tenser's Floating Disk*"],
			["2", "*Continual Flame*, *Spiritual Weapon*"],
			["3", "*Conjure Barrage*, *Elemental Weapon*"],
			["4", "*Fabricate*, *Stone Shape*"],
			["5", "*Creation*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Cantrip",
		spells: ["mending"],
		selection: ["mending"],
	}, {
		name: "Prepared, 1/LR free",
		spells: ["magic weapon"],
		selection: ["magic weapon"],
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["identify", "tenser's floating disk", "continual flame", "spiritual weapon", "conjure barrage", "elemental weapon", "fabricate", "stone shape", "creation"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of making", spList, spName, spType);
			},
			"My Mark of Making adds extra spells to the spell list(s) of my spellcasting class(es): *Identify*, *Tenser's Floating Disk*, *Continual Flame*, *Spiritual Weapon*, *Conjure Barrage*, *Elemental Weapon*, *Fabricate*, *Stone Shape*, and *Creation*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Making"); },
};
FeatsList["mark of passage"] = {
	name: "Mark of Passage",
	source: [["EFA", 41]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of passage"); },
	description: [
		"##Courier's Speed##. My Speed increases by 5 ft.",
		"##Intuitive Motion##. I can add +1d4 to Strength (Athletics) and Dexterity (Acrobatics) checks." + (typePF ? " " : "\n") +
		"##Magical Passage##. I always have *Misty Step* prepared. I can cast it 1/LR without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Courier's Speed***. Your Speed increases by 5 feet.",
		"***Intuitive Motion***. When you make a Strength (Athletics) or Dexterity (Acrobatics) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Magical Passage***. You always have the *Misty Step* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Passage Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Expeditious Retreat*, *Jump*"],
			["2", "*Find Steed*, *Pass without Trace*"],
			["3", "*Blink*, *Phantom Steed*"],
			["4", "*Dimension Door*, *Freedom of Movement*"],
			["5", "*Teleportation Circle*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["misty step"],
		selection: ["misty step"],
		firstCol: "oncelr+markedbox",
	}],
	speed: { walk: { spd: "+5", enc: "+5" } },
	spellsOfTheMark: ["expeditious retreat", "jump", "find steed", "pass without trace", "blink", "phantom steed", "dimension door", "freedom of movement", "teleportation circle"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of passage", spList, spName, spType);
			},
			"My Mark of Passage adds extra spells to the spell list(s) of my spellcasting class(es): *Expeditious Retreat*, *Jump*, *Find Steed*, *Pass without Trace*, *Blink*, *Phantom Steed*, *Dimension Door*, *Freedom of Movement*, and *Teleportation Circle*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Passage"); },
};
FeatsList["mark of scribing"] = {
	name: "Mark of Scribing",
	source: [["EFA", 41]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of scribing"); },
	description: [
		"##Gifted Scribe##. I add +1d4 to " + (typePF ? "Int" : "Intelligence") + " (History) and Calligrapher's Supplies checks.",
		"##Scribe's Insight##. I know the *Message* cantrip. I always have *Comprehend Languages* prepared, and from level 3 also *Magic Mouth*. I can cast each " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Gifted Scribe***. When you make an Intelligence (History) check or an ability check using Calligrapher's Supplies, you can roll 1d4 and add the number rolled to the ability check.",
		"***Scribe's Insight***. You know the *Message* cantrip. You also always have the *Comprehend Languages* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Magic Mouth* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Scribing Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Command*, *Illusory Script*"],
			["2", "*Animal Messenger*, *Silence*"],
			["3", "*Sending*, *Tongues*"],
			["4", "*Arcane Eye*, *Confusion*"],
			["5", "*Dream*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Cantrip",
		spells: ["message"],
		selection: ["message"],
	}, {
		name: "Prepared, 1/LR free",
		spells: ["comprehend languages"],
		selection: ["comprehend languages"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["magic mouth"],
		selection: ["magic mouth"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["command", "illusory script", "animal messenger", "silence", "sending", "tongues", "arcane eye", "confusion", "dream"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of scribing", spList, spName, spType);
			},
			"My Mark of Scribing adds extra spells to the spell list(s) of my spellcasting class(es): *Command*, *Illusory Script*, *Animal Messenger*, *Silence*, *Sending*, *Tongues*, *Arcane Eye*, *Confusion*, and *Dream*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Scribing"); },
};
FeatsList["mark of sentinel"] = {
	name: "Mark of Sentinel",
	source: [["EFA", 41]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of sentinel"); },
	description: [
		"##Sentinel's Intuition##. I add +1d4 to " + (typePF ? "Wis" : "Wisdom") + " (Insight or Perception) checks.",
		"##Guardian's Shield##. I always have *Shield* prepared. I can cast it 1/LR without a spell slot." + (typePF ? " I add spells to my class spell lists." : ""),
		"##Vigilant Guardian (" + (typePF ? "PB" : "Prof B") + "/LR)##. As a Reaction when an attack hits a creature I see in 5 ft, I can swap places with it to be hit instead." + (typePF ? "" : " ##Spells of the Mark##. Add to my class spell lists."),
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Sentinel's Intuition***. When you make a Wisdom (Insight or Perception) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Guardian's Shield***. You always have the *Shield* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"***Vigilant Guardian***. When a creature you can see within 5 feet of you is hit by an attack roll, you can take a Reaction to swap places with that creature, and you are hit by the attack instead. You can use this feature a number of times equal to your Proficiency Bonus and regain all expended uses when you finish a Long Rest.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Sentinel Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Compelled Duel*, *Shield of Faith*"],
			["2", "*Warding Bond*, *Zone of Truth*"],
			["3", "*Counterspell*, *Protection from Energy*"],
			["4", "*Death Ward*, *Guardian of Faith*"],
			["5", "*Bigby's Hand*"],
		],
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Mark of Sentinel (Vigilant Guardian)",
	action: [["reaction", ""]],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["shield"],
		selection: ["shield"],
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["compelled duel", "shield of faith", "warding bond", "zone of truth", "counterspell", "protection from energy", "death ward", "guardian of faith", "bigby's hand"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of sentinel", spList, spName, spType);
			},
			"My Mark of Sentinel adds extra spells to the spell list(s) of my spellcasting class(es): *Compelled Duel*, *Shield of Faith*, *Warding Bond*, *Zone of Truth*, *Counterspell*, *Protection from Energy*, *Death Ward*, *Guardian of Faith*, and *Bigby's Hand*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Sentinel"); },
};
FeatsList["mark of shadow"] = {
	name: "Mark of Shadow",
	source: [["EFA", 42]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of shadow"); },
	description: [
		"##Cunning Intuition##. I can add +1d4 to Dexterity (Stealth) " + (typePF ? "and" : "\x26") + " Charisma (Performance) checks.",
		"##Shape Shadows##. I know the *Minor Illusion* cantrip. I always have *Invisibility* prepared and can cast once per Long Rest without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Cunning Intuition***. When you make a Dexterity (Stealth) or Charisma (Performance) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Shape Shadows***. You know the *Minor Illusion* cantrip. You also always have the *Invisibility* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Shadow Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Disguise Self*, *Silent Image*"],
			["2", "*Darkness*, *Pass without Trace*"],
			["3", "*Clairvoyance*, *Major Image*"],
			["4", "*Greater Invisibility*, *Hallucinatory Terrain*"],
			["5", "*Mislead*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Cantrip",
		spells: ["minor illusion"],
		selection: ["minor illusion"],
	}, {
		name: "Prepared, 1/LR free",
		spells: ["invisibility"],
		selection: ["invisibility"],
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["disguise self", "silent image", "darkness", "pass without trace", "clairvoyance", "major image", "greater invisibility", "hallucinatory terrain", "mislead"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of shadow", spList, spName, spType);
			},
			"My Mark of Shadow adds extra spells to the spell list(s) of my spellcasting class(es): *Disguise Self*, *Silent Image*, *Darkness*, *Pass without Trace*, *Clairvoyance*, *Major Image*, *Greater Invisibility*, *Hallucinatory Terrain*, and *Mislead*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Shadow"); },
};
FeatsList["mark of storm"] = {
	name: "Mark of Storm",
	source: [["EFA", 42]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of storm"); },
	description: typePF ? "##Windwright's Intuition##. I add +1d4 to Dex (Acrobatics) and Navigator's Tools checks. ##Storm's Boon##. I have Lightning dmg Resistance. ##Storm Magic##. I know the *Thunderclap* cantrip. From level 3, I always have *Gust of Wind* prepared and can cast it 1/LR without a spell slot. ##Spells of the Mark##. Add to my class spells." : "##Windwright's Intuition##. I can add +1d4 to Dexterity (Acrobatics) checks and checks with Navigator's Tools. ##Storm's Boon##. I have Resistance to Lightning damage. ##Storm Magic##. I know the *Thunderclap* cantrip. From level 3, I always have *Gust of Wind* prepared and can cast it once per Long Rest without a spell slot. ##Spells of the Mark##. Add to my class spell lists.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Windwright's Intuition***. When you make a Dexterity (Acrobatics) check or an ability check using Navigator's Tools, you can roll 1d4 and add the number rolled to the ability check.",
		"***Storm's Boon***. You have Resistance to Lightning damage.",
		"***Storm Magic***. You know the *Thunderclap* cantrip. When you reach character level 3, you also always have the *Gust of Wind* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Storm Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Feather Fall*, *Fog Cloud*"],
			["2", "*Levitate*, *Shatter*"],
			["3", "*Sleet Storm*, *Wind Wall*"],
			["4", "*Conjure Minor Elementals*, *Control Water*"],
			["5", "*Conjure Elemental*"],
		],
	],
	dmgres: ["Lightning"],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Mark of Storm",
		spells: ["thunderclap"],
		selection: ["thunderclap"],
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["gust of wind"],
		selection: ["gust of wind"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["feather fall", "fog cloud", "levitate", "shatter", "sleet storm", "wind wall", "conjure minor elementals", "control water", "conjure elemental"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of storm", spList, spName, spType);
			},
			"My Mark of Storm adds extra spells to the spell list(s) of my spellcasting class(es): *Feather Fall*, *Fog Cloud*, *Levitate*, *Shatter*, *Sleet Storm*, *Wind Wall*, *Conjure Minor Elementals*, *Control Water*, and *Conjure Elemental*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Storm"); },
};
FeatsList["mark of warding"] = {
	name: "Mark of Warding",
	source: [["EFA", 42]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of warding"); },
	description: [
		"##Warder's Intuition##. I add +1d4 to " + (typePF ? "Intelligence" : "Int") + " (Investigation) checks and checks with Thieves' Tools.",
		"##Wards and Seals##. I always have *Alarm* and *Mage Armor* prepared, and from level 3 also *Arcane Lock*. I can cast each once per Long Rest without a spell slot.",
		"##Spells of the Mark##. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Warder's Intuition***. When you make an Intelligence (Investigation) check or an ability check using Thieves' Tools, you can roll 1d4 and add the number rolled to the ability check.",
		"***Wards and Seals***. You always have the *Alarm* and *Mage Armor* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest.",
		"You can also cast these spells using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Arcane Lock* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Warding Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Armor of Agathys*, *Sanctuary*"],
			["2", "*Knock*, *Nystul's Magic Aura*"],
			["3", "*Glyph of Warding*, *Magic Circle*"],
			["4", "*Leomund's Secret Chest*, *Mordenkainen's Faithful Hound*"],
			["5", "*Antilife Shell*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["alarm", "mage armor"],
		selection: ["alarm", "mage armor"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["arcane lock"],
		selection: ["arcane lock"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["armor of agathys", "sanctuary", "knock", "nystul's magic aura", "glyph of warding", "magic circle", "leomund's secret chest", "mordenkainen's faithful hound", "antilife shell"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of warding", spList, spName, spType);
			},
			"My Mark of Warding adds extra spells to the spell list(s) of my spellcasting class(es): *Armor of Agathys*, *Sanctuary*, *Knock*, *Nystul's Magic Aura*, *Glyph of Warding*, *Magic Circle*, *Leomund's Secret Chest*, *Mordenkainen's Faithful Hound*, and *Antilife Shell*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Warding"); },
};

// Feats - General (Greater Dragonmarks)
FeatsList["greater aberrant mark"] = {
	name: "Greater Aberrant Mark",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Aberrant Dragonmark Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("aberrant dragonmark") !== -1; },
	description: "##Improved Fortitude##. Aberrant Fortitude now adds +1d6 and recharges on a Short Rest. ##Mark of Inspiration (" + (typePF ? "Prof B/LR" : "Proficiency Bonus/Long Rest") + ")##. When I cast a cantrip, I can roll and expend 1 or 2 HD to gain " + (typePF ? "Temp HP" : "Temporary Hit Points") + " equal to the roll + my " + (typePF ? "Con" : "Constitution") + " mod and deal the roll as Force damage to a creature of my choice within 30 ft. [+1 " + (typePF ? "Con" : "Constitution") + "]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution score by 1, to a maximum of 20.",
		"***Improved Fortitude***. When you use the Aberrant Fortitude benefit of your Aberrant Dragonmark feat, you can roll 1d6 instead of 1d4. You also now regain your use of Aberrant Fortitude whenever you finish a Short or Long Rest.",
		"***Mark of Inspiration***. When you cast a cantrip, you can roll one or two of your unexpended Hit Point Dice. You gain a number of Temporary Hit Points equal to the number rolled plus your Constitution modifier, and one creature of your choice within 30 feet of you (not including you) takes Force damage equal to the number rolled. Those dice are then expended.",
		"You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	scores: [0, 0, 1, 0, 0, 0],
	extraLimitedFeatures: [{
		name: "Gr. Aberrant Mark (Inspiration)",
		usages: "Proficiency Bonus per ",
		usagescalc: "event.value = How('Proficiency Bonus');",
		recovery: "Long Rest",
	}, {
		// Will overwrite the existing
		name: "Aberrant Fortitude",
		usages: 1,
		recovery: "Short Rest",
		additional: "1d6",
	}],
	removeeval: function () {
		// This has to be done through a timeout, because the removeeval is processed before the extraLimitedFeatures
		var tempTimeOut = app.setTimeOut('FeatsList["greater aberrant mark"].restoreAberrantDragonmarkExtraLimitedFeatures();', 250);
	},
	restoreAberrantDragonmarkExtraLimitedFeatures: function () {
		// Restore the Aberrant Fortitude limited feature if Aberrant Dragonmark is still present
		if (CurrentFeats.known.indexOf("aberrant dragonmark") !== -1) {
			processExtraLimitedFeatures(true, "Aberrant Dragonmark (feat)", FeatsList["aberrant dragonmark"].extraLimitedFeatures);
		};
	},
};
FeatsList["greater mark of detection"] = {
	name: "Greater Mark of Detection",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Mark of Detection Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of detection") !== -1; },
	description: [
		"##Improved Intuition##. Deductive Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Shared Detection##. When I cast *See Invisibility* with my Magical Detection without a spell slot, I can choose a creature I can see within 30 ft to also gain the spell's benefits for its duration.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Deductive Intuition benefit of your Mark of Detection feat, you can roll 1d6 instead of 1d4.",
		"***Shared Detection***. When you use the Magical Detection benefit of your Mark of Detection feat to cast *See Invisibility* without a spell slot, you can choose one creature you can see within 30 feet of yourself. That creature also gains the benefits of the spell for its duration.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of detection",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["see invisibility"],
			selection: ["see invisibility"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "see invisibility" || spName !== "mark of detection") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					var thirtyFeet = What("Unit System") === "metric" ? ConvertToMetric("30 ft", 0.5) : "30 ft";
					spellObj.description = spellObj.description.replace("See", "I and ally in " + thirtyFeet + " see").replace("creatures and objects", "crea and obj");
					return true;
				}
			},
			"When I use the Magical Detection benefit of my Mark of Detection feat to cast *See Invisibility* without a spell slot, I can choose one creature I can see within 30 ft of myself. That creature also gains the benefits of the spell for its duration.",
		],
	},
};
FeatsList["greater mark of finding"] = {
	name: "Greater Mark of Finding",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Mark of Finding Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of finding") !== -1; },
	description: [
		"##Improved Intuition##. Hunter's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Improved Finding##. When I cast *Hunter's Mark* with my Finder's Magic without a spell slot, its range is doubled and I can have the target not benefit from the Invisible condition for the duration.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Hunter's Intuition benefit of your Mark of Finding feat, you can roll 1d6 instead of 1d4.",
		"***Improved Finding***. When you use the Finder's Magic benefit of your Mark of Finding to cast *Hunter's Mark* without a spell slot, the range of the spell is doubled, and you can modify the spell so that the target can't benefit from the Invisible condition for the duration.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of finding",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["hunter's mark"],
			selection: ["hunter's mark"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "hunter's mark" || spName !== "mark of finding") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					spellObj.range = spellObj.range.replace(/\d+/, function (match) { return Number(match) * 2; });
					var descrRx = /((if )?0HP: Bns change( crea)?); SL3:8h; SL5:24h/i;
					spellObj.description = spellObj.description.replace(descrRx, "it can't Invisible; $1");
					spellObj.descriptionShorter = spellObj.descriptionShorter.replace(descrRx, "it can't Invisible; $1");
					return true;
				}
			},
			"When I use the Finder's Magic benefit of my Mark of Finding to cast *Hunter's Mark* without a spell slot, the range of the spell is doubled, and I can modify the spell so that the target can't benefit from the Invisible condition for the duration.",
		],
	},
};
FeatsList["greater mark of handling"] = {
	name: "Greater Mark of Handling",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Mark of Handling Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of handling") !== -1; },
	description: (typePF ? "##Wild Intuition##. Uses 1d6." : "##Improved Intuition##. Wild Intuition uses 1d6.") + " ##" + (typePF ? "" : "Improved ") + "Handling##. After I hit " + (typePF ? "in melee" : "a melee attack") + " while on my mount, it can use a Reaction to move its Speed or attack once. ##Subdue Animal (Prof B/LR)##. As a Magic action, a Beast or Monstrosity I see " + (typePF ? "in" : "within") + " 30 ft must make a DC 10 Wis save (8+Wis+Prof B) or be Frightened until my next turn starts.",
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Wis Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Wild Intuition benefit of your Mark of Handling feat, you can roll 1d6 instead of 1d4.",
		"***Improved Handling***. While you are mounted, immediately after you hit a target within 5 feet of your mount with a melee attack roll, your mount can take a Reaction to move up to its Speed or take the Attack action to make one attack only (your choice).",
		"***Subdue Animal***. As a Magic action, you exert command over one Beast or Monstrosity you can see within 30 feet of yourself. The target must succeed on a Wisdom saving throw (DC 8 plus your Wisdom modifier and Proficiency Bonus) or have the Frightened condition until the start of your next turn. You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Handling (Subdue Animal)",
	action: [["action", ""]],
};
FeatsList["greater mark of healing"] = {
	name: "Greater Mark of Healing",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Healing Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of healing") !== -1; },
	description: [
		"##Improved Intuition##. Medical Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Improved Healing##. I can use Healing Touch to cast *Cure Wounds* without a spell slot a number of times equal to my Proficiency Bonus per Long Rest. When I cast *Cure Wounds*, I can treat any 1 or 2 rolled for the HP restored as a 3.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Medical Intuition benefit of your Mark of Healing feat, you can roll 1d6 instead of 1d4.",
		"***Improved Healing***. You can now use the Healing Touch benefit of your Mark of Healing feat to cast *Cure Wounds* without using a spell slot a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest. Additionally, when you cast *Cure Wounds* and roll dice to determine the number of Hit Points restored, you can treat any 1 or 2 on a roll as a 3.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Healing (Cure Wounds)",
};
FeatsList["greater mark of hospitality"] = {
	name: "Greater Mark of Hospitality",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Hospitality Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of hospitality") !== -1; },
	description: [
		"##Improved Intuition##. Ever Hospitable now adds +1d6" + (typePF ? ", not +1d4." : " instead of +1d4."),
		"##Improved Hospitality##. Once per Long Rest when I cast *Purify Food and Drink*, I can forgo its normal effect to instead refresh each creature of my choice within 30 ft. They each lose 1 level of Exhaustion and gain 2 Temporary " + (typePF ? "HP (Prof Bonus + ABI mod)." : "Hit Points (Prof Bonus + ABILITY mod)."),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Ever Hospitable benefit of your Mark of Hospitality feat, you can roll 1d6 instead of 1d4.",
		"***Improved Hospitality***. When you cast *Purify Food and Drink*, you can modify the spell so that instead of its normal effect, each creature of your choice within 30 feet of you is refreshed. Each affected creature's Exhaustion level is reduced by 1, and the creature gains Temporary Hit Points equal to your Proficiency Bonus plus your Intelligence, Wisdom, or Charisma modifier (choose when you select this feat). Once you modify the spell with this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Hospitality (Improved Hospitality)",
	scorestxt: "+1 to one ability score of my choice",
	spellcastingBonusElsewhere: {
		addTo: "mark of hospitality",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["purify food and drink"],
			selection: ["purify food and drink"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "purify food and drink" || spName !== "mark of hospitality") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					var featChoice = CurrentFeats.choices[CurrentFeats.known.indexOf("greater mark of hospitality")];
					var oFeat = FeatsList["greater mark of hospitality"][featChoice];
					var abi = oFeat ? oFeat.name.replace(/.*\[(Int|Wis|Cha).*/, "$1") : "Wis";
					spellObj.ritual = false;
					spellObj.name = "Gr. " + spellObj.name;
					spellObj.description = "5-ft rad nonmagical food/drink no poison/rot, or all in 30 ft PB+" + abi + " mod Temp HP, -1 lvl Exhaustion";
					if (What("Unit System") === "metric") {
						spellObj.description = ConvertToMetric(spellObj.description, 0.5);
						if (!typePF) spellObj.description = spellObj.description.replace("Exhaustion", "Exhaust.");
					}
					return true;
				}
			},
			"When I cast *Purify Food and Drink*, I can modify the spell so that instead of its normal effect, each creature of my choice within 30 feet of me is refreshed. Each affected creature's Exhaustion level is reduced by 1, and the creature gains Temporary Hit Points equal to my Proficiency Bonus plus my Intelligence, Wisdom, or Charisma modifier (choose when I select this feat). Once I modify the spell with this benefit, I can't do so again until I finish a Long Rest.",
		],
	},
	choicesNotInMenu: true,
	choices: ["Add Intelligence modifier to Temp HP gained", "Add Wisdom modifier to Temp HP gained", "Add Charisma modifier to Temp HP gained"],
	"add intelligence modifier to temp hp gained": {
		name: "Greater Mark of Hospitality [Int THP]",
		calculate: 'var ability = "Intelligence"; var abi = ability.substring(0, 3); var tempHP = Number(What(abi + " Mod")) + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABILITY/g, ability).replace(/ABI/g, abi).replace(/\\d+ (Temporary (HP|Hit Points))/, tempHP + " $1");',
	},
	"add wisdom modifier to temp hp gained": {
		name: "Greater Mark of Hospitality [Wis THP]",
		calculate: 'var ability = "Wisdom"; var abi = ability.substring(0, 3); var tempHP = Number(What(abi + " Mod")) + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABILITY/g, ability).replace(/ABI/g, abi).replace(/\\d+ (Temporary (HP|Hit Points))/, tempHP + " $1");',
	},
	"add charisma modifier to temp hp gained": {
		name: "Greater Mark of Hospitality [Cha THP]",
		calculate: 'var ability = "Charisma"; var abi = ability.substring(0, 3); var tempHP = Number(What(abi + " Mod")) + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABILITY/g, ability).replace(/ABI/g, abi).replace(/\\d+ (Temporary (HP|Hit Points))/, tempHP + " $1");',
	},
};
FeatsList["greater mark of making"] = {
	name: "Greater Mark of Making",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Making Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of making") !== -1; },
	description: [
		"##Improved Intuition##. Artisan's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Improved Making##. When I use the Spellsmith benefit of my Mark of Making feat to cast *Magic Weapon* without a spell slot, I cast the spell as its level 3 version.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Artisan's Intuition benefit of your Mark of Making feat, you can roll 1d6 instead of 1d4.",
		"***Improved Making***. When you use the Spellsmith benefit of your Mark of Making feat to cast *Magic Weapon* without a spell slot, you cast the spell as its level 3 version.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of making",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["magic weapon"],
			selection: ["magic weapon"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "magic weapon" || spName !== "mark of making") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Gr. " + spellObj.name + " (lvl 3)";
					spellObj.description = spellObj.description.replace("+1", "+2").replace(/;? ?SL3.*/, "");
					return true;
				}
			},
			"When I use the Spellsmith benefit of my Mark of Making feat to cast *Magic Weapon* without a spell slot, I cast the spell as its level 3 version.",
		],
	},
};
FeatsList["greater mark of passage"] = {
	name: "Greater Mark of Passage",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Passage Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of passage") !== -1; },
	description: [
		"##Improved Intuition##. Intuitive Motion now adds +1d6" + (typePF ? ", not +1d4." : " instead of +1d4."),
		"##Improved Passage##. When I use Magical Passage to cast *Misty Step* without a spell slot, up to two willing creatures I can see within 30 ft can each use a Reaction to also teleport up to 30 ft to an empty space they can see.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Intuitive Motion benefit of your Mark of Passage feat, you can roll 1d6 instead of 1d4.",
		"***Improved Passage***. When you use the Magical Passage benefit of your Mark of Passage feat to cast *Misty Step* without a spell slot, you can also choose up to two willing creatures you can see within 30 feet of yourself before you teleport. Each target can then take a Reaction to also teleport up to 30 feet to an unoccupied space it can see.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of passage",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["misty step"],
			selection: ["misty step"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "misty step" || spName !== "mark of passage") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					var thirtyFeet = What("Unit System") === "metric" ? ConvertToMetric("30 ft", 0.5) : "30 ft";
					spellObj.description = spellObj.description.replace("unoccupied", "empty") + "; 2 willing crea I see in " + thirtyFeet + " can React to do the same";
					return true;
				}
			},
			"When I use the Magical Passage benefit of my Mark of Passage feat to cast *Misty Step* without a spell slot, I can also choose up to two willing creatures I can see within 30 ft of myself before I teleport. Each target can then take a Reaction to also teleport up to 30 ft to an unoccupied space it can see.",
		],
	},
};
FeatsList["greater mark of scribing"] = {
	name: "Greater Mark of Scribing",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Scribing Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of scribing") !== -1; },
	description: [
		"##Improved Intuition##. Gifted Scribe now adds +1d6" + (typePF ? ", not +1d4." : " instead of +1d4."),
		"##Inspired Scribing##. Once per Long Rest when I cast *Comprehend Languages*, I can choose three willing creatures I see within 30 ft to also gain its benefits, and we can communicate telepathically within 1 mile of each other for its duration.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Gifted Scribe benefit of your Mark of Scribing feat, you can roll 1d6 instead of 1d4.",
		"***Inspired Scribing***. When you cast *Comprehend Languages*, you can modify the spell to encompass up to three willing creatures you can see within 30 feet of yourself. Each chosen creature also gains the benefits of the spell for the duration. In addition, for the duration of the spell, you and the chosen creatures can communicate telepathically with each other while within 1 mile of each other. Once you modify the spell with this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Scribing (Inspired Scribing)",
};
FeatsList["greater mark of sentinel"] = {
	name: "Greater Mark of Sentinel",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Sentinel Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of sentinel") !== -1; },
	description: [
		"##Improved Intuition##. Sentinel's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Improved Sentinel##. When I use my Vigilant Guardian benefit of my Mark of Sentinel feat, I can also make one attack with a weapon or an Unarmed Strike as part of that same Reaction.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Sentinel's Intuition benefit of your Mark of Sentinel feat, you can roll 1d6 instead of 1d4.",
		"***Improved Sentinel***. When you use the Vigilant Guardian benefit of your Mark of Sentinel feat, you can also make one attack with a weapon or an Unarmed Strike as part of that same Reaction.",
	],
};
FeatsList["greater mark of shadow"] = {
	name: "Greater Mark of Shadow",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Mark of Shadow Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of shadow") !== -1; },
	description: [
		"##Improved Intuition##. Cunning Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Improved Shadow##. When I use the Shape Shadows benefit of my Mark of Shadow feat to cast *Invisibility* without a spell slot, I cast the spell as its level 3 version.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Cunning Intuition benefit of your Mark of Shadow feat, you can roll 1d6 instead of 1d4.",
		"***Improved Shadow***. When you use the Shape Shadows benefit of your Mark of Shadow feat to cast *Invisibility* without a spell slot, you cast the spell as its level 3 version.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of shadow",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["invisibility"],
			selection: ["invisibility"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "invisibility" || spName !== "mark of shadow") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater Mark " + spellObj.name;
					spellObj.description = spellObj.description.replace("1+1/SL", "2");
					return true;
				}
			},
			"When I use the Shape Shadows benefit of my Mark of Shadow feat to cast *Invisibility* without a spell slot, I cast the spell as its level 3 version.",
		],
	},
};
FeatsList["greater mark of storm"] = {
	name: "Greater Mark of Storm",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Mark of Storm Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of storm") !== -1; },
	description: [
		"##Improved Intuition##. Windwright's Intuition now adds " + (typePF ? "d6 not d4." : "+1d6 instead of +1d4."),
		"##Improved Storm##. When I use the Storm Magic benefit of my Mark of Storm feat to cast *Gust of Wind* without a spell slot, I also gain a Fly Speed of 60 ft for the duration of the spell.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Windwright's Intuition benefit of your Mark of Storm feat, you can roll 1d6 instead of 1d4.",
		"***Improved Storm***. When you use the Storm Magic benefit of your Mark of Storm feat to cast *Gust of Wind* without a spell slot, you also gain a Fly Speed of 60 feet for the duration of the spell.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of storm",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["gust of wind"],
			selection: ["gust of wind"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "gust of wind" || spName !== "mark of storm") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					spellObj.description = "60 ft long, 10 ft wide wind line; all in cast/end save or push 15 ft; Bns change direction; I 60 ft Fly Spd";
					if (What("Unit System") === "metric") {
						spellObj.description = ConvertToMetric(spellObj.description, 0.5);
						if (!typePF) spellObj.description = spellObj.description.replace(/(\d) m\b/g, "$1m");
					}
					return true;
				}
			},
			"When I use the Storm Magic benefit of my Mark of Storm feat to cast *Gust of Wind* without a spell slot, I also gain a Fly Speed of 60 ft for the duration of the spell.",
		],
	},
};
FeatsList["greater mark of warding"] = {
	name: "Greater Mark of Warding",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Mark of Warding Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of warding") !== -1; },
	description: [
		"##Improved Intuition##. Warder's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"##Improved Warding (Proficiency Bonus per Long Rest)##. As a Reaction when a creature makes an attack against me or a creature I can see within 30 ft, I can impose Disadvantage on that attack roll.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Warder's Intuition benefit of your Mark of Warding feat, you can roll 1d6 instead of 1d4.",
		"***Improved Warding***. When a creature makes an attack roll against you or a creature you can see within 30 feet of yourself, you can take a Reaction to impose Disadvantage on that roll. You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Warding (Improved Warding)",
	action: [["reaction", ""]],
};

// Feats - General
FeatsList["potent dragonmark"] = {
	name: "Potent Dragonmark",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Any Dragonmark Feat",
	prereqeval: function (v) {
		if (v.characterLevel < 4) return false;
		for (var i = 0; i < CurrentFeats.known.length; i++) {
			if (FeatsList[CurrentFeats.known[i]] && FeatsList[CurrentFeats.known[i]].type === "dragonmark") return true;
		}
		return false;
	},
	description: "##Dragonmark Preparation##. I always have the Dragonmark's Spells of the Mark prepared. ##Dragonmark Spellcasting##. I have an extra spell slot that I can use only for prepared spells from my Dragonmark" + (typePF ? "" : " feat") + " or this feat. The spell slot" + (typePF ? "" : "'s level") + " is half my level (round up, max level 5) and I regain it after a Short Rest" + (typePF ? "." : " (see Limited Features)."),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase the spellcasting ability score used by your Dragonmark feat by 1, to a maximum of 20.",
		"***Dragonmark Preparation***. You always have the spells on your Spells of the Mark list (if any) prepared.",
		"***Dragonmark Spellcasting***. You have one extra spell slot to cast the spells granted by your Dragonmark feat. The spell slot's level is half your level (round up), to a maximum of level 5. You regain the expended slot when you finish a Short or Long Rest. You can use this spell slot to cast only a spell you have prepared because of your Dragonmark feat or the Dragonmark Preparation benefit of this feat.",
	],
	usages: 1,
	recovery: "Short Rest",
	limfeaname: "Dragonmark Spell Slot",
	additional: levels.map(function (n) {
		return "level " + Math.min(5, Math.ceil(n / 2));
	}),
	selfChoosing: function () {
		for (var i = 0; i < CurrentFeats.known.length; i++) {
			var sKey = CurrentFeats.known[i];
			if (FeatsList[sKey] && /dragonmark/i.test(FeatsList[sKey].type) && CurrentSpells[sKey] && CurrentSpells[sKey].ability) {
				return AbilityScores.names[CurrentSpells[sKey].ability - 1];
			}
		}
	},
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				var FUNCTS = FeatsList["potent dragonmark"].spellsOfTheMarkFunctions;
				// Only do something for the Spellcasting or Pact Magic feature of a class
				if (!FUNCTS.isClassCaster(spName)) return;
				// (Re)apply the Spells of the Mark. Even for bonus lists, as this could be the first time this function is called for a caster
				if (FUNCTS.sync(spName)) SetStringifieds("spells");
				// Don't change the list if there are no Spells of the Mark, a list of spells is already given, this is a bonus list, or this is for psionics
				var oCast = CurrentSpells[spName];
				if (!oCast.spellsOfTheMark || spList.spells || spList.psionic || spType.indexOf("bonus") !== -1) return;
				if (/list/i.test(spType)) {
					// List caster: add them to the list too, so that they still appear on the generated spell sheet if the sheet read `extra` before this function updated it.
					// If they are also in `extra`, they will be in `notspells` and thus not added twice. calcChanges.spellAdd marks them as Always Prepared if the sheet doesn't.
					FUNCTS.addToList(spList, "extraspells", oCast.spellsOfTheMark);
				} else {
					// Known/spellbook caster: they are always prepared, so they shouldn't be selectable as spells known / spellbook spells
					FUNCTS.addToList(spList, "notspells", oCast.spellsOfTheMark);
					// The class' original `extra` spells were options to select from, so add them to the list instead (see `sync`)
					if (oCast.spellsOfTheMarkOptions) FUNCTS.addToList(spList, "extraspells", oCast.spellsOfTheMarkOptions);
				}
			},
			"I always have the spells on my Spells of the Mark list (if any) prepared.",
		],
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				// Only for Spells of the Mark that are not bonus spells (bonus spells have their own first column)
				var oCast = CurrentSpells[spName];
				if (isBonusSpell || !oCast || !oCast.spellsOfTheMark || oCast.spellsOfTheMark.indexOf(spellKey) === -1) return;
				// Only change an (un)checked box, not something like "atwill" or "oncelr", nor something that is already "markedbox",
				// only for list and spellbook casters, as known casters have no column for preparing spells,
				// and not if the spell sheet only shows prepared spells, as the sheet doesn't mark Always Prepared spells then either.
				if (!/^(checkbox|checkedbox)$/.test(spellObj.firstCol) || !/list|book/i.test(oCast.typeSp) || oCast.typeList === 3) return;
				spellObj.firstCol = "markedbox";
				return true;
			},
			"I always have the spells on my Spells of the Mark list (if any) prepared.",
		],
	},
	eval: function () {
		// Apply the Spells of the Mark to every class' `extra` right away, as the spellList function might not run before the spell sheet generation uses `extra`
		FeatsList["potent dragonmark"].spellsOfTheMarkFunctions.syncAll();
	},
	removeeval: function () {
		// Restore `extra` and `extraSpecial` of every class to what the sheet set them to
		FeatsList["potent dragonmark"].spellsOfTheMarkFunctions.syncAll(true);
	},
	spellsOfTheMarkFunctions: {
		// Get the Spells of the Mark of the first Dragonmark feat that has them
		getSpellsOfTheMark: function () {
			for (var i = 0; i < CurrentFeats.known.length; i++) {
				var oFeat = FeatsList[CurrentFeats.known[i]];
				if (oFeat && oFeat.spellsOfTheMark) return oFeat.spellsOfTheMark;
			}
			return false;
		},
		// Whether this CurrentSpells entry is the Spellcasting or Pact Magic feature of a class
		isClassCaster: function (sCast) {
			var oCast = CurrentSpells[sCast];
			return !!(oCast && ClassList[sCast] && oCast.factor && oCast.list);
		},
		// Get `extra` or `extraSpecial` the way the sheet set them, ignoring changes made by this feat.
		// This uses the same logic as processSpellcastingExtra(), which is the only function that sets these attributes.
		getNative: function (oCast, sAttr) {
			var oRem = oCast[sAttr + "Rem"];
			if (!oRem) return undefined;
			var aKeys = Object.keys(oRem).sort().reverse();
			return aKeys.length ? oRem[aKeys[0]] : undefined;
		},
		// Set or delete an attribute
		setAttr: function (oCast, sAttr, value) {
			if (value === undefined) {
				delete oCast[sAttr];
			} else {
				oCast[sAttr] = value;
			}
		},
		// Get state to compare
		getState: function (oCast) {
			return [
				oCast.extra,
				oCast.extraSpecial,
				oCast.spellsOfTheMark,
				oCast.spellsOfTheMarkOptions,
			].map(String).join("|");
		},
		// Add spells to an attribute of a common spell list object
		addToList: function (spList, sAttr, aSpells) {
			spList[sAttr] = (spList[sAttr] ? spList[sAttr] : []).concat(aSpells);
		},
		// Set `extra` and `extraSpecial` of class CurrentSpells entries so the Spells of the Mark are always prepared
		// This can be run as often as needed, as all is derived from native states
		// Returns true if something changed
		sync: function (sCast, bRemove) {
			var oCast = CurrentSpells[sCast];
			if (!oCast) return false;
			var aMark = bRemove || !this.isClassCaster(sCast) ? false : this.getSpellsOfTheMark();
			// Nothing to apply and nothing applied before, so leave this caster alone
			if (!aMark && !oCast.spellsOfTheMark) return false;
			var sBefore = this.getState(oCast);
			var aNatExtra = this.getNative(oCast, "extra");
			var bNatSpecial = this.getNative(oCast, "extraSpecial");
			if (aMark) {
				aMark = aMark.slice(); // a copy, so FeatsList is never changed
				var aExtra, aOptions;
				var bSpecial = bNatSpecial;
				var aNatOther = !aNatExtra ? [] : aNatExtra.filter(function (n) {
					return aMark.indexOf(n) === -1;
				});
				if (/list/i.test(oCast.typeSp)) {
					// List casters have the extra spells on the spell sheet regardless of extraSpecial. If they aren't always prepared, calcChanges.spellAdd will correct that
					aExtra = aNatOther.concat(aMark);
				} else if (!aNatExtra || !aNatExtra.length || bNatSpecial) {
					// Known/spellbook caster without `extra` spells or with `extraSpecial == true` have no conflict
					aExtra = aNatOther.concat(aMark);
					bSpecial = true;
				} else {
					// Known/spellbook caster with `extra` spells and `extraSpecial == false` (a 5e warlocks) require special attention
					// `extra` is ony the Spells of the Mark with `extraSpecial == true`
					// Original `extra` spells will be handled by calcChanges.spellList
					aExtra = aMark;
					bSpecial = true;
					aOptions = aNatOther.length ? aNatOther : undefined;
				}
				oCast.extra = aExtra;
				oCast.extraSpecial = bSpecial;
				oCast.spellsOfTheMark = aMark;
				oCast.spellsOfTheMarkOptions = aOptions;
			} else {
				oCast.extra = aNatExtra;
				oCast.extraSpecial = bNatSpecial;
				delete oCast.spellsOfTheMark;
				delete oCast.spellsOfTheMarkOptions;
			}
			return sBefore !== this.getState(oCast);
		},
		// Run `sync` for all CurrentSpells entries and save the changes
		syncAll: function (bRemove) {
			var bChanged = false;
			for (var sCast in CurrentSpells) {
				if (this.sync(sCast, bRemove)) bChanged = true;
			}
			if (bChanged) {
				SetStringifieds("spells");
				CurrentUpdates.types.push("spells");
			}
		},
	},
};

// Feats - Epic Boon
FeatsList["boon of siberys"] = {
	name: "Boon of Siberys",
	source: [["EFA", 45]],
	type: "epic boon",
	prerequisite: "Level 19+, Eberron Campaign",
	prereqeval: function (v) { return v.characterLevel >= 19; },
	description: [
		"When I gain this feat, I choose a level 8 or lower Sorcerer spell or a spell from the feat's table, and Intelligence, Wisdom, or Charisma as my spellcasting ability for it.",
		"I always have this spell prepared and can cast it once per Short Rest without a spell slot or spell components.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Aberrant Magic***. Choose a level 8 or lower spell from the Sorcerer spell list or a spell from the Siberys Dragonmark Spells table (the table includes dragonmark suggestions if you'd like to associate a spell with one of the marks). You always have that spell prepared. You can cast it once without a spell slot or spell components, and you regain the ability to cast it in that way when you finish a Short or Long Rest. You can also cast this spell using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you gain this feat).",
		[
			["Spell", "", "Suggested Dragonmark"],
			["*Animal Shapes*", "Handling"],
			["*Control Weather*", "Storm"],
			["*Demiplane*", "Making"],
			["*Heroes' Feast*", "Hospitality"],
			["*Maze*", "", "Warding"],
			["*Mind Blank*", "Sentinel"],
			["*Plane Shift*", "Passage"],
			["*Project Image*", "Shadow"],
			["*Regenerate*", "Healing"],
			["*Symbol*", "", "Scribing"],
			["*Teleport*", "", "Finding"],
			["*True Seeing*", "Detection"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Aberrant Magic",
		"class": "sorcerer",
		level: [1, 8],
		extraspells: ["animal shapes", "control weather", "demiplane", "heroes' feast", "maze", "mind blank", "plane shift", "project image", "regenerate", "symbol", "teleport", "true seeing"],
		firstCol: "oncesr+markedbox",
	}],
};

[ // Add ability score choices to the feats
	{ key: "greater mark of detection" },
	{ key: "greater mark of finding" },
	{ key: "greater mark of handling", bAddDescriptionAbbreviations: true },
	{ key: "greater mark of healing", bAddDescriptionAbbreviations: typePF },
	{ key: "greater mark of making" },
	{ key: "greater mark of passage" },
	{ key: "greater mark of scribing" },
	{ key: "greater mark of sentinel" },
	{ key: "greater mark of shadow" },
	{ key: "greater mark of storm" },
	{ key: "greater mark of warding" },
	{ key: "potent dragonmark", bAddDescriptionAbbreviations: typePF, abilities: ["Intelligence", "Wisdom", "Charisma"] },
	{ key: "boon of siberys", iScoresMaximum: 30, bAddNameAbbreviations: false },
].forEach(function (entry) {
	if (entry.bAddNameAbbreviations === undefined) entry.bAddNameAbbreviations = typePF;
	addAbilityScoreChoicesToFeat(FeatsList[entry.key], entry.abilities, entry.iScoresMaximum, entry.bAddNameAbbreviations, entry.bAddDescriptionAbbreviations);
});

// Supernatural Gifts - Charm
var EFA_charms = {
	manifestZone: [
		"A Bastion with a Manifest Zone is infused with the planar energy of one of Eberron's planes of existence. Choose the plane when you build this facility.",
		"***Empower: Manifest Charm***. When you issue the Empower order to this facility, the facility's hireling conducts magical rites for the next 7 days. At the end of that period, you gain a special Charm (see \"Supernatural Gifts\" in the *Dungeon Master's Guide*) a Manifest Charm, which lasts until you use it. You don't need to be in the Bastion while the rites are performed to gain their benefit. The effects of the Charm depend on the facility's linked plane:",
	],
	museum: "Your Museum contains one treasure that gives you a magical Charm (see \"Supernatural Gifts\" in the *Dungeon Master's Guide*) when you spend 7 days studying it and then finish a Long Rest in your Bastion. The Charm lasts for 7 days or until you use it. You can't gain another Charm from this facility while you still have one. The effect of the Charm depends on the origin of the treasure in your Museum. You can choose one of the following options (your DM might make more options available or limit the existing options based on your past expeditions):",
	spellChanges: {
		components: "",
		compMaterial: "Spells cast from a Charm require no spell components.",
		changes: "If a Charm lets a character cast a spell, the character can do so without expending a spell slot or providing any spell components.",
	},
};
FeatsList["manifest zone charm"] = {
	name: "Charm from Manifest Zone",
	sortname: "Manifest Zone Charm (Manifest Charm)",
	nameAlt: "Manifest Charm",
	source: [["EFA", 49]],
	type: "supernatural gift (charm)",
	choicesNotInMenu: true,
	choices: ["Daanvi, the Perfect Order", "Dolurrh, the Realm of the Dead", "Fernia, the Sea of Fire", "Irian, the Eternal Dawn", "Lamannia, the Twilight Forest", "Mabar, the Endless Night", "Risia, the Plain of Ice", "Shavarath, the Battleground", "Syrania, the Azure Sky", "Thelanis, the Faerie Court", "Xoriat, the Realm of Delirium"],
	"daanvi, the perfect order": {
		name: "Manifest Charm of Daanvi, the Perfect Order",
		source: [["EFA", 50]],
		description: "I can expend the Charm (no action required) to end the Blinded, Deafened, Paralyzed, or Poisoned condition on myself.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Daanvi, the Perfect Order**. You can expend the Charm (no action required) to end the Blinded, Deafened, Paralyzed, or Poisoned condition on yourself.",
		]),
	},
	"dolurrh, the realm of the dead": {
		name: "Manifest Charm of Dolurrh, the Realm of the Dead",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell from the Necromancy school, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Dolurrh, the Realm of the Dead**. When you use a spell slot to cast a spell from the Necromancy school, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"fernia, the sea of fire": {
		name: "Manifest Charm of Fernia, the Sea of Fire",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that deals Fire damage, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Fernia, the Sea of Fire**. When you use a spell slot to cast a spell that deals Fire damage, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"irian, the eternal dawn": {
		name: "Manifest Charm of Irian, the Eternal Dawn",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that restores Hit Points or deals Radiant damage, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Irian, the Eternal Dawn**. When you use a spell slot to cast a spell that restores Hit Points or deals Radiant damage, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"lamannia, the twilight forest": {
		name: "Manifest Charm of Lamannia, the Twilight Forest",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that conjures or summons a Beast, Elemental, or Fey (such as *Conjure Animals*, *Find Steed*, or *Summon Fey*), I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Lamannia, the Twilight Forest**. When you use a spell slot to cast a spell that conjures or summons a Beast, an Elemental, or a Fey (including *Conjure Animals*, *Conjure Elemental*, *Conjure Fey*, *Conjure Minor Elementals*, *Conjure Woodland Beings*, *Find Steed*, *Summon Beast*, *Summon Elemental*, or *Summon Fey*), you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"mabar, the endless night": {
		name: "Manifest Charm of Mabar, the Endless Night",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that animates or summons an Undead (including *Animate Dead*, *Create Undead*, and *Summon Undead*), I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Mabar, the Endless Night**. When you use a spell slot to cast a spell that animates or summons an Undead (including *Animate Dead*, *Create Undead*, or *Summon Undead*), you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"risia, the plain of ice": {
		name: "Manifest Charm of Risia, the Plain of Ice",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that deals Cold damage, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Risia, the Plain of Ice**. When you use a spell slot to cast a spell that deals Cold damage, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"shavarath, the battleground": {
		name: "Manifest Charm of Shavarath, the Battleground",
		source: [["EFA", 50]],
		description: "When I score a Critical Hit, I can expend the Charm (no action required) to deal an extra 10 damage of one of the types dealt by the attack.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Shavarath, the Battleground**. When you score a Critical Hit, you can expend the Charm (no action required) to deal an extra 10 damage of one of the types dealt by the attack.",
		]),
	},
	"syrania, the azure sky": {
		name: "Manifest Charm of Syrania, the Azure Sky",
		source: [["EFA", 50]],
		description: "I can expend the Charm as a Bonus Action to gain a Fly Speed equal to my Speed for 1 minute.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Syrania, the Azure Sky**. You can expend the Charm as a Bonus Action to gain a Fly Speed equal to your Speed for 1 minute.",
		]),
		action: [["bonus action", ""]],
	},
	"thelanis, the faerie court": {
		name: "Manifest Charm of Thelanis, the Faerie Court",
		source: [["EFA", 50]],
		description: "When I cast a spell from the Enchantment or Illusion school, I can expend the Charm (no action required) to give one target of the spell Disadvantage on its saving throw against the spell.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Thelanis, the Faerie Court**. When you cast a spell from the Enchantment or Illusion school, you can expend the Charm (no action required) to give one target of the spell Disadvantage on its saving throw against the spell.",
		]),
	},
	"xoriat, the realm of delirium": {
		name: "Manifest Charm of Xoriat, the Realm of Delirium",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell, I can expend the Charm (no action required) to roll on the Wild Magic Surge table in the *Player's Handbook*.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Xoriat, the Realm of Delirium**. When you use a spell slot to cast a spell, you can expend the Charm (no action required) to roll on the Wild Magic Surge table in the *Player's Handbook*.",
		]),
	},
};
FeatsList["museum charm"] = {
	name: "Charm from Museum",
	sortname: "Museum Charm",
	source: [["EFA", 51]],
	type: "supernatural gift (charm)",
	choicesNotInMenu: true,
	choices: ["Charm of Argonnessen", "Charm of Ashtakala", "Charm of Dhakaan", "Charm of Khyber", "Charm of Xen'drik"],
	"charm of argonnessen": {
		name: "Charm of Argonnessen (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know Draconic. I can expend the Charm to cast *Dragon's Breath* (level 4 version), targeting myself only.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Argonnessen**. While you have this Charm, you know Draconic. You can expend the Charm to cast *Dragon's Breath* (level 4 version), targeting yourself only.",
		],
		languageProfs: ["Draconic"],
		spellFirstColTitle: "Us",
		spellcastingAbility: "class", // assumption, not clear in RAW
		spellcastingBonus: [{
			name: "One-time use",
			spells: ["dragon's breath"],
			selection: ["dragon's breath"],
			firstCol: "checkbox",
		}],
		spellChanges: {
			"dragon's breath": Object.assign({}, EFA_charms.spellChanges, {
				nameShort: "Dragon's Breath (level 4)",
				range: "Self",
				description: "Action to breathe 15-ft Cone, all crea 5d6 Acid/Cold/Fire/Lightn./Poison dmg; save half",
				descriptionShorter: false,
				changes: "Cast as if using a level 4 spell slot, but can only target myself. " + EFA_charms.spellChanges.changes,
			}),
		},
	},
	"charm of ashtakala": {
		name: "Charm of Ashtakala (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know Abyssal and Infernal. I can expend the Charm to cast *Ray of Sickness* (level 4 version).",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Ashtakala**. While you have this Charm, you know Abyssal and Infernal. You can expend the Charm to cast *Ray of Sickness* (level 4 version).",
		],
		languageProfs: ["Abyssal", "Infernal"],
		spellFirstColTitle: "Us",
		spellcastingAbility: "class", // assumption, not clear in RAW
		spellcastingBonus: [{
			name: "One-time use",
			spells: ["ray of sickness"],
			selection: ["ray of sickness"],
			firstCol: "checkbox",
		}],
		spellChanges: {
			"ray of sickness": Object.assign({}, EFA_charms.spellChanges, {
				nameShort: "Ray of Sickness (level 4)",
				description: "Ranged spell attack for 5d8 Poison damage and Poisoned until my next turn ends",
				changes: "Cast as if using a level 4 spell slot. " + EFA_charms.spellChanges.changes,
			}),
		},
	},
	"charm of dhakaan": {
		name: "Charm of Dhakaan (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know the Goblin language. I can expend the Charm to cast *Staggering Smite*.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Dhakaan**. While you have this Charm, you know the Goblin language. You can expend the Charm to cast *Staggering Smite*.",
		],
		languageProfs: ["Goblin"],
		spellFirstColTitle: "Us",
		spellcastingAbility: "class", // assumption, not clear in RAW
		allowUpCasting: false,
		spellcastingBonus: [{
			name: "One-time use",
			spells: ["staggering smite"],
			selection: ["staggering smite"],
			firstCol: "checkbox",
		}],
		spellChanges: {
			"staggering smite": EFA_charms.spellChanges,
		},
	},
	"charm of khyber": {
		name: "Charm of Khyber (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I have Darkvision with a range of 120 ft. I can expend the Charm to gain Truesight with a range of 60 ft for 1 minute.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Khyber**. While you have this Charm, you have Darkvision with a range of 120 feet. You can expend the Charm to gain Truesight with a range of 60 feet for 1 minute.",
		],
		vision: [["Darkvision", 120]],
	},
	"charm of xen'drik": {
		name: "Charm of Xen'drik (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know the Giant language. As a Bonus Action, I can expend the Charm to change my Strength score to 25 for 1 hour.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Xen'drik**. While you have this Charm, you know the Giant language. As a Bonus Action, you can expend the Charm to change your Strength score to 25 for 1 hour.",
		],
		action: [["bonus action", ""]],
		languageProfs: ["Giant"],
	},
};

// Spells
SpellsList["homunculus servant"] = {
	name: "Homunculus Servant",
	classes: ["artificer"],
	source: [["EFA", 21]],
	ritual: true,
	level: 2,
	school: "Conj",
	time: "1 h",
	range: "10 ft",
	components: "V,S,M\u0192",
	compMaterial: "A gem worth 100+ GP",
	duration: "Instantaneous",
	description: "Summon homunculus; replaces previous; ally; takes turn after me; obeys commands; see book (100gp)",
	descriptionFull: [
		"You summon a special homunculus in an unoccupied space within range. This creature uses the **Homunculus Servant** stat block. If you already have a homunculus from this spell, the homunculus is replaced by the new one. You determine the homunculus's appearance, such as a mechanical-looking bird, winged vial, or miniature animate cauldron.",
		"***Combat***. The homunculus is an ally to you and your allies. In combat, it shares your Initiative count, but it takes its turn immediately after yours. It obeys your commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
/* Summons aren't yet correctly implemented
// The creature summoned by the Homunculus Servant spell (with the values for a level 2 spell slot)
CreatureList["homunculus servant"] = {
	name: "Homunculus Servant",
	nameThis: "homunculus",
	source: [["EFA", 21]],
	size: 5,
	type: "Construct",
	alignment: "Neutral",
	ac: 13,
	hp: 15,
	hd: [2, 4],
	speed: "20 ft, Fly 30 ft",
	scores: [4, 15, 12, 10, 10, 7],
	immunities: "Poison; Exhaustion, Poisoned",
	senses: "Darkvision 60 ft",
	passivePerception: 10,
	languages: "Telepathy 1 mile (works only with its summoner)",
	challengeRating: "0",
	proficiencyBonus: 2,
	proficiencyBonusLinked: true,
	attacksAction: 1,
	addMod: [{
		type: "skill", field: "all", mod: 2,
		text: "The homunculus adds the level of the spell that summoned it (2 for a level 2 spell slot) to all its ability checks and saving throws.",
	}, {
		type: "save", field: "all", mod: 2,
		text: "The homunculus adds the level of the spell that summoned it (2 for a level 2 spell slot) to all its ability checks and saving throws.",
	}],
	attacks: [{
		name: "Force Strike",
		ability: 4, // will be overridden by useSpellMod
		damage: [1, 6, "force"],
		range: "Melee (5 ft) or 30 ft",
		description: "Damage bonus equals the spell's level",
		modifiers: ["", "2"],
		abilitytodamage: false,
		useSpellMod: "artificer",
	}],
	traits: [{
		name: "Magic Bond",
		description: "The [THIS] adds the spell's level to its ability checks and saves. At spell level 2, it has 15 HP (2 HD); each higher level gives +5 HP, +1 HD, and +1 to its checks, saves, and Force Strike damage.",
	}, {
		name: "Evasion",
		description: "When subjected to an effect that allows a Dex save for half damage, the [THIS] takes no damage on a success and half on a failure. Not while Incapacitated.",
	}],
	actions: [{
		name: "Channel Magic (Reaction)",
		description: "When its summoner casts a spell that has a range of touch while the [THIS] is within 120 ft of them, the [THIS] can deliver the spell through its touch.",
	}],
	features: [{
		name: "Summoner",
		description: "The [THIS] is an ally to its summoner and their allies. In combat, it shares its summoner's Initiative count, but takes its turn immediately after theirs. It obeys its summoner's commands (no action required by them). If they don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
	}],
};
*/

// Magic Items
MagicItemsList["boots of the winding path"] = {
	name: "Boots of the Winding Path",
	source: [["EFA", 112]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	attunement: true,
	description: "While wearing these boots, I can take a Bonus Action to teleport up to 15 ft to an unoccupied space I can see. I must have occupied that space at some point during the current turn.",
	descriptionFull: "While wearing these boots, you can take a Bonus Action to teleport up to 15 feet to an unoccupied space you can see. You must have occupied that space at some point during the current turn.",
	action: [["bonus action", ""]],
};
MagicItemsList["dazzling weapon"] = {
	name: "Dazzling Weapon",
	nameTest: /dazzling.+(weapon|\uFEFF)/i,
	source: [["EFA", 112]],
	type: "Weapon (Any Simple or Martial)",
	rarity: "Rare",
	attunement: true,
	description: "This +1 weapon has 4 charges and regains 1d4 at dawn. As a Reaction after I'm hit by an attack roll, I can expend 1 charge to have the attacker make a DC 15 Con save or be Blinded until its next turn ends. As a Bonus Action, I can start or stop the weapon shedding 30-ft radius Bright Light and 30 ft additional Dim Light.",
	descriptionFull: [
		"This magic weapon grants a +1 bonus to attack and damage rolls made with it. While holding it, you can take a Bonus Action to cause it to shed Bright Light in a 30-foot radius and Dim Light for an additional 30 feet. You can extinguish the light as a Bonus Action.",
		"The weapon has 4 charges. You can take a Reaction immediately after being hit by an attack roll to expend 1 of the weapon's charges and force the attacker to make a DC 15 Constitution saving throw. On a failed save, the attacker has the Blinded condition until the end of its next turn. The weapon regains 1d4 expended charges daily at dawn.",
	],
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	action: [["bonus action", " (start/stop light)"], ["reaction", ""]],
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Dazzling", "\uFEFF"],
		itemName1stPage: ["suffix", "Dazzling"],
		descriptionChange: false,
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial;
		},
	},
	calcChanges: {
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && /dazzling/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			},
			'If I include the words "Dazzling" in the name of a Simple or Martial weapon, it will be treated as a Dazzling Weapon magic item. It adds +1 to hit and damage.',
		],
	},
};
MagicItemsList["helm of awareness"] = {
	name: "Helm of Awareness",
	source: [["EFA", 112]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	description: "While wearing this helmet, I have Advantage on Initiative rolls.",
	descriptionFull: "While wearing this helmet, you have Advantage on Initiative rolls.",
	advantages: [["Initiative", true]],
};
MagicItemsList["manifold tool"] = {
	name: "Manifold Tool",
	source: [["EFA", 112]],
	type: "Wondrous Item",
	rarity: "Common",
	attunement: true,
	description: "This tool takes the form of a wrench, a screwdriver, or another basic tool. As a Magic action, I can touch the item and transform it into a type of Artisan's Tools of my choice. Whatever form the tool takes, I have proficiency with it when I use it.",
	descriptionFull: "This tool takes the form of a wrench, a screwdriver, or another basic tool. As a Magic action, you can touch the item and transform it into a type of Artisan's Tools of your choice. Whatever form the tool takes, you have proficiency with it when you use it.",
	action: [["action", ""]],
};
MagicItemsList["mind sharpener"] = {
	name: "Mind Sharpener",
	source: [["EFA", 112]],
	type: "Ring",
	rarity: "Uncommon",
	attunement: true,
	description: "The item has 4 charges. When I fail a Constitution saving throw to maintain Concentration, I can take a Reaction and expend 1 of the item's charges to succeed instead. The item regains 1d4 expended charges daily at dawn.",
	descriptionFull: "The item has 4 charges. When you fail a Constitution saving throw to maintain Concentration, you can take a Reaction and expend 1 of the item's charges to succeed instead. The item regains 1d4 expended charges daily at dawn.",
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	action: [["reaction", ""]],
};
MagicItemsList["repeating shot"] = {
	name: "Repeating Shot",
	source: [["EFA", 112]],
	type: "Weapon (Any Simple or Martial with the Ammunition Property)",
	rarity: "Uncommon",
	attunement: true,
	description: "I have a +1 bonus to hit and damage on ranged attacks made with this magic weapon. The weapon ignores the Loading property. When I make a ranged attack with the weapon but don't provide it with ammunition, it creates a piece of magic ammunition that vanishes right after it hits or misses.",
	descriptionFull: [
		"This magic weapon grants a +1 bonus to attack and damage rolls made with it when it's used to make a ranged attack, and it ignores the Loading property if it has that property.",
		"If the weapon lacks ammunition, it produces its own, automatically creating one piece of magic ammunition when the wielder makes a ranged attack roll with it. The ammunition created by the weapon vanishes the instant after it hits or misses a target.",
	],
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: "suffix",
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial || !(inObj.ammo || /ammunition/i.test(inObj.description));
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isSimpleOrMartial && (v.theWea.ammo || /ammunition/i.test(fields.Description)) && /^(?=.*repeating)(?=.*shot).*$/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description = fields.Description.replace(/^loading[;,] ?|[;,] ?loading/i, "");
					fields.Description += (fields.Description ? "; " : "") + "Makes own ammunition";
				}
			},
			'If I include the words "Repeating Shot" in the name of a Simple or Martial weapon with the Ammunition property, it will be treated as a Repeating Shot magic weapon. It adds +1 to hit and damage when used for a ranged attack, ignores the Loading property, and creates its own ammunition.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && v.isRangedWeapon && (v.theWea.ammo || /ammunition/i.test(fields.Description)) && /^(?=.*repeating)(?=.*shot).*$/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			}, "",
		],
	},
};
MagicItemsList["repulsion shield"] = {
	name: "Repulsion Shield",
	source: [["EFA", 112]],
	type: "Shield",
	rarity: "Uncommon",
	description: "While wielding this shield, I have a +1 bonus to AC. The shield has 4 charges and regains 1d4 expended charges daily at dawn. As a Reaction when a Large or smaller creature within 5 ft hits me with a melee attack roll, I can expend 1 charge to push the attacker up to 15 ft straight away from me.",
	descriptionFull: [
		"You gain a +1 bonus to Armor Class while wielding this shield.",
		"The shield has 4 charges. While holding it, when a Large or smaller creature within 5 feet of you hits you with a melee attack roll, you can take a Reaction to expend 1 of the shield's charges and push the attacker up to 15 feet straight away. The shield regains 1d4 expended charges daily at dawn.",
	],
	weight: 6,
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	action: [["reaction", ""]],
	shieldAdd: ["Repulsion Shield", 3, 6],
};
MagicItemsList["returning weapon"] = {
	name: "Returning Weapon",
	nameTest: /returning.+(weapon|\uFEFF)/i,
	source: [["EFA", 112]],
	type: "Weapon (Any Simple or Martial with the Thrown Property)",
	rarity: "Uncommon",
	description: "This magic weapon grants a +1 bonus to attack and damage rolls made with it, and it returns to my hand immediately after I use it to make a ranged attack roll.",
	descriptionFull: "This magic weapon grants a +1 bonus to attack and damage rolls made with it, and it returns to your hand immediately after you use it to make a ranged attack roll.",
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Returning", "\uFEFF"],
		itemName1stPage: ["suffix", "Returning"],
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial || !/thrown/i.test(inObj.description);
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isSimpleOrMartial && /thrown/i.test(fields.Description) && /returning/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description += (fields.Description ? "; " : "") + "Returns after ranged attack";
				}
			},
			'If I include the words "Returning" in the name of a Simple or Martial weapon with the Thrown property, it will be treated as a Returning Weapon magic item. It adds +1 to hit and damage, and it returns to my hand right after I make a ranged attack roll with it.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && /thrown/i.test(fields.Description) && /returning/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			}, "",
		],
	},
};
MagicItemsList["spell-refueling ring"] = {
	name: "Spell-Refueling Ring",
	source: [["EFA", 112]],
	type: "Ring",
	rarity: "Uncommon",
	attunement: true,
	prerequisite: "Requires Attunement by a Spellcaster",
	prereqeval: function (v) { return v.isSpellcaster; },
	description: "While wearing this ring, I can recover one expended spell slot as a Bonus Action. The recovered slot can be of level 3 or lower. Once used, the ring can't be used again until the next dawn.",
	descriptionFull: "While wearing this ring, you can recover one expended spell slot as a Bonus Action. The recovered slot can be of level 3 or lower. Once used, the ring can't be used again until the next dawn.",
	usages: 1,
	recovery: "Dawn",
	action: [["bonus action", ""]],
};

// pub_20260616_RHW_incomplete.js
// This file adds material from Ravenloft: The Horrors Within to MPMB's Character Record Sheet for 5.5e

SourceList["RHW"] = {
	name: "Ravenloft: The Horrors Within (incomplete)",
	abbreviation: "RHW",
	group: "Campaign Sourcebooks",
	campaignSetting: "Ravenloft",
	url: "https://marketplace.dndbeyond.com/rulebooks/6015000",
	date: "2026/06/16",
};

// Subclasses
AddSubClass("sorcerer", "shadow", {
	regExpSearch: /^(?=.*shadow)(?=.*(sorcerer|sorcery)).*$/i,
	subname: "Shadow Sorcery",
	subnameShort: "Shadow",
	fullname: "Shadow Sorcerer",
	source: [["RHW", 23]],
	features: {
		"subclassfeature3": {
			name: "Eyes of the Dark",
			source: [["RHW", 24]],
			minlevel: 3,
			description: desc([
				"I can see normally through areas of Darkness created by spells that I cast.",
				"I have 120 ft Darkvision and 10 ft Blindsight.",
			]),
			vision: [["Darkvision", 120], ["Blindsight", 10]],
			spellcastingExtra: ["bane", "inflict wounds", "darkness", "pass without trace", "hunger of hadar", "nondetection", "greater invisibility", "phantasmal killer", "contagion", "creation"],
			spellcastingExtraApplyNonconform: true,
		},
		"subclassfeature3.1": {
			name: "Strength of the Grave",
			source: [["RHW", 24]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"If I would drop to 0 Hit Points and not die outright, I can make a Charisma save (DC 5 + damage taken) to instead have my Charisma modifier plus " + n + " (Sorcerer level) Hit Points.",
					"Once I succeed on this save, I can't use this feature again until I finish a Long Rest.",
				]);
			}),
			additional: levels.map(function (n) {
				return n < 3 ? "" : n + "+Cha mod";
			}),
			usages: 1,
			recovery: "Long Rest",
		},
		"subclassfeature6": {
			name: "Beasts of Ill Omen",
			source: [["RHW", 24]],
			minlevel: 6,
			description: desc([
				"As a Bonus Action, I can spend 3 Sorcery Points to cast *Summon Beast* without Material components. When I cast this spell, I can have it not require Concentration, but then its duration becomes 1 minute and it ends early if I recast it. (\u2736) I can't cast it with spell slots.",
				"Enemies within 5 ft of the summoned beast have Disadvantage on saves against my spells.",
			]),
			action: [["bonus action", " (3 SP)"]],
			additional: "3 Sorcery Points",
			spellcastingBonus: [{
				name: "Beasts of Ill Omen",
				spells: ["summon beast"],
				selection: ["summon beast"],
			}],
			spellFirstColTitle: "SP",
			spellChanges: {
				"summon beast": {
					name: "Summon Beast (\u2736)",
					time: "Bns",
					components: "V,S",
					compMaterial: "",
					duration: "1min/conc,1h",
					description: "Bestial Spirit; obeys commands; enemies in 5 ft Disadv on saves vs my spells; see Beasts of Ill Omen",
					changes: "I can cast *Summon Beast* only by expending 3 Sorcery Points, not by using spell slots. It then doesn't require a Material component and enemies within 5 ft of the summoned spirit have Disadvantage on saves against my spells. I can also choose to cast it in a way that it doesn't require concentration, but then it has a duration of 1 minute and ends early if I cast it again.",
					firstCol: 3,
				},
			},
		},
		"subclassfeature14": {
			name: "Shadow Walk",
			source: [["RHW", 24]],
			minlevel: 14,
			description: desc(
				"As a Bonus Action while I'm in Dim Light or Darkness, I can teleport up to 120 ft to an empty space that I can see that is also in Dim Light or Darkness."
			),
			actions: [["bonus action", ""]],
		},
		"subclassfeature18": {
			name: "Umbral Form",
			source: [["RHW", 24]],
			minlevel: 18,
			description: desc([
				"When I use Innate Sorcery, I can gain these benefits. I can expend 6 SP to regain use of this.",
				"***Incorporeal Movement***. I can move through creatures and objects as if they were Difficult Terrain, but I take 1d10 Force damage if I end my turn inside a creature or an object.",
				"***Shadow Resilience***. I have Resistance to all damage except Force and Radiant damage.",
			]),
			usages: 1,
			recovery: "Long Rest",
			altResource: "6 SP",
		},
	},
}, true);
AddSubClass("warlock", "undead", {
	regExpSearch: /^(?=.*undead)(?=.*warlock).*$/i,
	subname: "Undead Patron",
	source: [["RHW", 24]],
	features: {
		"subclassfeature3": { // includes improvements from Grave Touched, Necrotic Husk and Superior Dread.
			name: "Form of Dread",
			source: [["RHW", 24]],
			minlevel: 3,
			description: levels.map(function (n) {
				var lines = [
					"As a Bonus Action, I can transform into an avatar of my patron, gaining the following benefits for 1 minute, until I am Incapacitated, or I end the form (no action).",
					"***Facsimile of Life***. I gain 1d10 + " + n + " (Warlock level) Temporary Hit Points.",
					"***Fearless Form***. I have Immunity to being Frightened. Frightened ends on transformation.",
					"***Frightful Avatar***. Once per turn when I hit a creature, I can have it make a Wisdom save or be Frightened until the end of my next turn.",
				];
				if (n >= 6) {
					lines.push("***Dreaded Necrosis***. Once per turn when I hit a creature and deal Necrotic damage, I can roll an additional damage die when determining the Necrotic damage the target takes.");
				}
				if (n >= 10) {
					lines.push("***Necrotic Resilience***. I have Immunity to Necrotic damage.");
				}
				if (n >= 14) {
					lines.push(
						"***Dread Resistance***. I have Resistance to Bludgeoning, Piercing, and Slashing damage.",
						"***Ghostly Flight***. I have a hover Fly Speed equal to my Speed. I can move through objects and creatures as if they are Difficult Terrain, taking 1d10 Force damage if I end my turn inside.",
						"***Profane Casting***. When I cast a Conjuration or Necromancy Warlock spell, I cast it without any Verbal, Somatic, or Material components, except those that are costly or consumed."
					);
				}
				return desc(lines);
			}),
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "Long Rest",
			spellcastingExtra: ["bane", "blindness/deafness", "phantasmal force", "ray of sickness", "speak with dead", "summon undead", "greater invisibility", "phantasmal killer", "antilife shell", "cloudkill"],
			spellcastingExtraApplyNonconform: true,
		},
		"subclassfeature6": {
			name: "Grave Touched",
			source: [["RHW", 24]],
			minlevel: 6,
			description: " [also improves Form of Dread]" + desc([
				"***Arcane Necrosis***. Once per turn when I cast a spell that deals damage, I can change that spell's damage type to Necrotic.",
				"Necrotic damage from my attacks, Warlock spells, and Warlock features ignores Resistance.",
				"***Undead Endurance***. I don't gain Exhaustion levels from dehydration, malnutrition, or suffocation. I don't need to sleep and magic can't put me to sleep.",
			]),
			savetxt: { immune: ["Sleep magic"] },
		},
		"subclassfeature10": {
			name: "Necrotic Husk",
			source: [["RHW", 25]],
			minlevel: 10,
			description: levels.map(function (n) {
				return " [also improves Form of Dread]" + desc([
					"***Necrotic Resilience***. I have Resistance to Necrotic damage.",
					"***Unholy Resuscitation*** (1\xD7 per Short Rest). If I drop to 0 HP and don't die outright, I can cause each creature of my choice within a 30 ft Emanation to take 2d10 plus my Charisma modifier Necrotic damage. They can make a Constitution save to halve the damage.",
					"My Hit Points then change to " + (2 * n) + " (twice Warlock level) and I gain 1 Exhaustion level.",
				]);
			}),
			extraLimitedFeatures: [{
				name: "Unholy Resuscitation",
				usages: 1,
				recovery: "Short Rest",
			}],
			dmgres: ["Necrotic"],
		},
		"subclassfeature14": {
			name: "Superior Dread",
			source: [["RHW", 25]],
			minlevel: 14,
			description: " [improves Form of Dread]",
		},
	},
}, true);

// Backgrounds
// NB: take Haunted One traits/bonds/ideals/flaws from CoS/VRGtR

// Feats - Origin


// Feats - Dark Gift


// Magic Items


import { toList } from "./gleam.mjs";
import * as $types from "./types.mjs";
import {
  Battled,
  BcOne,
  Boty,
  Channel,
  ChannelItem,
  Connection,
  Dancer,
  DancerEntity,
  Event,
  Freeze,
  Footwork,
  InspiredBy,
  LearnedFrom,
  Move,
  MoveEntity,
  Power,
  Style,
  Teaches,
} from "./types.mjs";

/**
 * Seed dancers — BC ONE legends and foundational figures
 */
export function dancers() {
  return toList([
    new Dancer(
      "Menno",
      "Netherlands",
      2000,
      0,
      "Hustle Kidz, Red Bull BC One All Stars",
      true,
      "Three-time Red Bull BC One World Champion. Known for signature style and control.",
    ),
    new Dancer(
      "Phil Wizard",
      "Canada",
      2010,
      0,
      "Now or Never, 7 Commandoz",
      true,
      "Red Bull BC One World Champion 2022. Known for intricate threads and freezes.",
    ),
    new Dancer(
      "Victor",
      "USA",
      1995,
      0,
      "MF Kidz, Squadron",
      true,
      "Red Bull BC One World Champion 2015. Power moves master with explosive energy.",
    ),
    new Dancer(
      "Lil Zoo",
      "Morocco",
      2004,
      0,
      "Lil Zoo Energy, El Mouwahidin",
      true,
      "Red Bull BC One World Champion 2019. Blends power and style with North African flavor.",
    ),
    new Dancer(
      "Hong 10",
      "South Korea",
      2000,
      0,
      "Drifterz, 7 Commandoz",
      true,
      "Two-time Red Bull BC One World Champion. Pioneer of modern power move combinations.",
    ),
    new Dancer(
      "Shigekix",
      "Japan",
      2012,
      0,
      "Foundnation, Body Carnival",
      false,
      "Olympic medalist. Known for speed and dynamic footwork.",
    ),
    new Dancer(
      "Ami",
      "Japan",
      2010,
      0,
      "Good Foot",
      true,
      "Red Bull BC One World Champion 2018 and 2023. Dominant female competitor.",
    ),
    new Dancer(
      "Logistx",
      "USA",
      2015,
      0,
      "Underground Flow",
      false,
      "Red Bull BC One World Champion 2021. Youngest champion at age 16.",
    ),
    new Dancer(
      "Issei",
      "Japan",
      2008,
      0,
      "Foundnation",
      true,
      "Red Bull BC One World Champion 2016. Master of power move flow and transitions.",
    ),
    new Dancer(
      "Wing",
      "South Korea",
      2002,
      0,
      "Jinjo Crew, 7 Commandoz",
      true,
      "Red Bull BC One World Champion 2008. Style master with impeccable musicality.",
    ),
  ]);
}

/**
 * Seed moves — foundational breaking moves
 */
export function moves() {
  return toList([
    new Move(
      "Windmill",
      new Power(),
      "unknown",
      1983,
      "Continuous rotational power move using back and shoulders as pivot.",
      "",
      0,
      0,
      5,
    ),
    new Move(
      "Airflare",
      new Power(),
      "unknown",
      1994,
      "Horizontal spinning power move with both hands leaving the ground.",
      "",
      0,
      0,
      9,
    ),
    new Move(
      "Headspin",
      new Power(),
      "unknown",
      1980,
      "Spinning on the head. One of the earliest power moves.",
      "",
      0,
      0,
      4,
    ),
    new Move(
      "1990s",
      new Power(),
      "unknown",
      1990,
      "One-handed spin on the back, named after the year.",
      "",
      0,
      0,
      7,
    ),
    new Move(
      "Flare",
      new Power(),
      "unknown",
      1984,
      "Legs swing in a circular motion while hands support.",
      "",
      0,
      0,
      6,
    ),
    new Move(
      "Thread",
      new Style(),
      "unknown",
      1995,
      "Weaving limbs through each other to create knot-like patterns.",
      "",
      0,
      0,
      5,
    ),
    new Move(
      "Footwork 6-step",
      new Footwork(),
      "unknown",
      1978,
      "The foundational footwork pattern of breaking.",
      "",
      0,
      0,
      2,
    ),
    new Move(
      "Chair Freeze",
      new Freeze(),
      "unknown",
      1982,
      "Balancing on one hand with legs hooked around the arm.",
      "",
      0,
      0,
      4,
    ),
    new Move(
      "Baby Freeze",
      new Freeze(),
      "unknown",
      1980,
      "Basic freeze position, head and hands form a tripod.",
      "",
      0,
      0,
      2,
    ),
    new Move(
      "Hollowback",
      new Freeze(),
      "unknown",
      1990,
      "Inverted freeze with back arched and feet touching the ground.",
      "",
      0,
      0,
      7,
    ),
  ]);
}

/**
 * Seed events — historic breaking competitions
 */
export function events() {
  return toList([
    new Event(
      "Red Bull BC One World Final 2023",
      2023,
      "Paris, France",
      new BcOne(),
      "Ami",
      "",
      "Ami won her second title.",
    ),
    new Event(
      "Red Bull BC One World Final 2022",
      2022,
      "New York, USA",
      new BcOne(),
      "Phil Wizard",
      "",
      "Phil Wizard claimed his first title.",
    ),
    new Event(
      "Red Bull BC One World Final 2021",
      2021,
      "Moscow, Russia",
      new BcOne(),
      "Logistx",
      "",
      "Logistx became the youngest champion.",
    ),
    new Event(
      "Red Bull BC One World Final 2019",
      2019,
      "Mumbai, India",
      new BcOne(),
      "Lil Zoo",
      "",
      "Lil Zoo brought Moroccan flavor to the top.",
    ),
    new Event(
      "Red Bull BC One World Final 2018",
      2018,
      "Zurich, Switzerland",
      new BcOne(),
      "Ami",
      "",
      "Ami became the first female champion.",
    ),
    new Event(
      "Red Bull BC One World Final 2016",
      2016,
      "Nagoya, Japan",
      new BcOne(),
      "Issei",
      "",
      "Issei dominated with power flow.",
    ),
    new Event(
      "Red Bull BC One World Final 2015",
      2015,
      "Rome, Italy",
      new BcOne(),
      "Victor",
      "",
      "Victor finally claimed the title.",
    ),
    new Event(
      "Battle of the Year 1990",
      1990,
      "Hanover, Germany",
      new Boty(),
      "unknown",
      "",
      "The first major international breaking competition.",
    ),
  ]);
}

/**
 * Seed connections — cultural transmission graph edges
 */
export function connections() {
  return toList([
    new Connection(
      "Hong 10",
      "Phil Wizard",
      "Airflare",
      "Red Bull BC One World Final 2022",
      2022,
      new InspiredBy(),
      8,
    ),
    new Connection(
      "Victor",
      "Issei",
      "Windmill",
      "Red Bull BC One World Final 2016",
      2016,
      new LearnedFrom(),
      7,
    ),
    new Connection(
      "Menno",
      "Wing",
      "Thread",
      "Red Bull BC One World Final 2008",
      2008,
      new InspiredBy(),
      9,
    ),
    new Connection(
      "Lil Zoo",
      "Hong 10",
      "1990s",
      "Red Bull BC One World Final 2019",
      2019,
      new LearnedFrom(),
      8,
    ),
    new Connection(
      "Shigekix",
      "Issei",
      "Airflare",
      "Red Bull BC One World Final 2023",
      2023,
      new Teaches(),
      6,
    ),
    new Connection(
      "Ami",
      "Logistx",
      "Footwork 6-step",
      "Red Bull BC One World Final 2021",
      2021,
      new Battled(),
      10,
    ),
  ]);
}

/**
 * Seed channels — are.na-like collections
 */
export function channels() {
  return toList([
    new Channel(
      "Power Move Evolution",
      "The development of power moves from 1980 to today",
      toList([
        new ChannelItem(new MoveEntity(), "Windmill"),
        new ChannelItem(new MoveEntity(), "Airflare"),
        new ChannelItem(new MoveEntity(), "Headspin"),
        new ChannelItem(new DancerEntity(), "Victor"),
        new ChannelItem(new DancerEntity(), "Hong 10"),
      ]),
    ),
    new Channel(
      "BC One Champions",
      "Every Red Bull BC One World Final winner",
      toList([
        new ChannelItem(new DancerEntity(), "Menno"),
        new ChannelItem(new DancerEntity(), "Phil Wizard"),
        new ChannelItem(new DancerEntity(), "Lil Zoo"),
        new ChannelItem(new DancerEntity(), "Ami"),
        new ChannelItem(new DancerEntity(), "Victor"),
        new ChannelItem(new DancerEntity(), "Issei"),
        new ChannelItem(new DancerEntity(), "Wing"),
      ]),
    ),
    new Channel(
      "Japanese Powerhouses",
      "The dominant Japanese breaking scene",
      toList([
        new ChannelItem(new DancerEntity(), "Shigekix"),
        new ChannelItem(new DancerEntity(), "Ami"),
        new ChannelItem(new DancerEntity(), "Issei"),
      ]),
    ),
    new Channel(
      "Foundational Moves",
      "Moves every b-boy and b-girl should know",
      toList([
        new ChannelItem(new MoveEntity(), "Footwork 6-step"),
        new ChannelItem(new MoveEntity(), "Baby Freeze"),
        new ChannelItem(new MoveEntity(), "Windmill"),
        new ChannelItem(new MoveEntity(), "Flare"),
      ]),
    ),
  ]);
}

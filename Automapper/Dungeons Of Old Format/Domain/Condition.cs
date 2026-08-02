using System;
using System.Collections.Generic;
using System.Text;

namespace Dungeons_Of_Old_Format.Domain
{
    public sealed record Threshold
    {
        public int? AtLeast { get; init; }
        public int? AtMost { get; init; }
    }

    public sealed record Condition
    {
        // {"flag":"WON_FLAG"}
        public string? Flag { get; init; }
        // {"open":"TRAP_DOOR"}
        public string? Open { get; init; }
        // {"state":["BEAR","tame"]}
        public string[]? State { get; init; }
        public string? Carrying { get; init; }
        public string? Present { get; init; }
        // {"chance":35}
        public int? Chance { get; init; }
        public bool? CarryingNothing { get; init; }
        // {"has":["LAMP","lit"]}
        public string[]? Has { get; init; }
        // {"in":["COFFIN","PLAYER"]}
        public string[]? In { get; init; }
        public Threshold? Score { get; init; }
        public Threshold? Turn { get; init; }
        public string? Visited { get; init; }

        public Condition? Not { get; init; }
        public Condition[]? All { get; init; }
        public Condition[]? Any { get; init; }
    }

    public static class Cond
    {
        public static Condition Flag(string id) => new() { Flag = id };

        public static Condition Open(string id) => new() { Open = id };

        public static Condition State(string obj, string s) => new() { State = [obj, s] };

        public static Condition Carrying(string id) => new() { Carrying = id };

        public static Condition Present(string id) => new() { Present = id };

        public static Condition Chance(int pct) => new() { Chance = pct };

        public static Condition EmptyHanded() => new() { CarryingNothing = true };

        public static Condition Has(string obj, string flag) => new() { Has = [obj, flag] };

        public static Condition In(string obj, string cont) => new() { In = [obj, cont] };

        public static Condition Score(int atLeast) => new() { Score = new() { AtLeast = atLeast } };

        public static Condition Turn(int atLeast) => new() { Turn = new() { AtLeast = atLeast } };

        public static Condition Visited(string room) => new() { Visited = room };

        public static Condition Not(Condition c) => new() { Not = c };

        public static Condition All(params Condition[] cs) => new() { All = cs };

        public static Condition Any(params Condition[] cs) => new() { Any = cs };
    }
}
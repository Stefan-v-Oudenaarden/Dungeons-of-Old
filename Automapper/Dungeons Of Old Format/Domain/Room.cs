using System;
using System.Collections.Generic;
using System.Text;

namespace Dungeons_Of_Old_Format.Domain
{
    public class Room
    {
        public string Id { get; init; } = "";
        public string Name { get; init; } = "";
        public Descriptions Descriptions { get; init; } = new();

        // "flags": { "land": true, "lit": true, "outside": true },
        public Dictionary<string, bool> Flags { get; init; } = [];

        // "tags": ["no-thief"],
        public List<string> Tags { get; init; } = [];

        public List<string> Scenery { get; init; } = [];

        public List<string> Objects { get; init; } = [];

        public List<Connection> Connections { get; init; } = [];

        public Dictionary<string, int> Score { get; init; } = [];

        public string? State { get; init; }

        public List<string>? States = [];
    }
}
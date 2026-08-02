using System;
using System.Collections.Generic;
using System.Text;

namespace Dungeons_Of_Old_Format.Domain
{
    public class Connection
    {
        public string Name { get; init; } = "";
        public string? Destination { get; init; }
        public string? Result { get; init; }
        public Condition? Condition { get; init; }
        public string? ConditionFailure { get; init; }
    }
}
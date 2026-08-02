using System;
using System.Collections.Generic;
using System.Text;

namespace Dungeons_Of_Old_Format.Domain
{
    public sealed record DescriptionRule
    {
        public Condition? When { get; init; }
        public required string Text { get; init; }
    }

    public class Descriptions
    {
        public string Description { get; init; } = "";
        public string? FirstTimeDescription { get; init; }
        public string? LongDescription { get; init; }
        public string? GroundDescription { get; init; }
        public List<DescriptionRule>? ConditionalDescriptions { get; init; }
    }
}
namespace Adventure.AdventureData;

public class Location
{
    public LocationDescription Description { get; set; } = new();
    public Dictionary<string, bool> Conditions { get; set; } = new();
    public List<Hint>? Hints { get; set; }
    public string? Sound { get; set; }
    public bool Loud { get; set; }
    public List<TravelRule> Travel { get; set; } = new();
}

public class LocationDescription
{
    public string? Long { get; set; }
    public string? Short { get; set; }
    public string? Maptag { get; set; }
}

public class TravelRule
{
    public List<string> Verbs { get; set; } = new();
    public List<string>? Cond { get; set; }
    public List<string> Action { get; set; } = new();
}

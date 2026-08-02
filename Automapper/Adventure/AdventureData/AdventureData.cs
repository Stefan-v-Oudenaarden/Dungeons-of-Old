namespace Adventure.AdventureData;

public class AdventureData
{
    public List<Dictionary<string, Motion>> Motions { get; set; } = new();
    public List<HintEntry> Hints { get; set; } = new();
    public List<Dictionary<string, Location>> Locations { get; set; } = new();
    public List<string> Dwarflocs { get; set; } = new();
    public List<Dictionary<string, string?>> ArbitraryMessages { get; set; } = new();
    public List<ScoreClass> Classes { get; set; } = new();
    public List<TurnThreshold> TurnThresholds { get; set; } = new();
    public List<Dictionary<string, GameObject>> Objects { get; set; } = new();
    public List<Obituary> Obituaries { get; set; } = new();
    public List<Dictionary<string, GameAction>> Actions { get; set; } = new();
}

public static class OmapExtensions
{
    // !!omap deserializes as a list of single-entry dictionaries; flatten to a lookup.
    public static Dictionary<string, T> Flatten<T>(this List<Dictionary<string, T>> omap) =>
        omap.SelectMany(d => d).ToDictionary(kv => kv.Key, kv => kv.Value);
}

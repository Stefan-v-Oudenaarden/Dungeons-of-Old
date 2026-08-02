namespace Adventure.AdventureData;

public class GameAction
{
    public string? Message { get; set; }
    public List<string>? Words { get; set; }
    public bool Oldstyle { get; set; } = true;
    public bool Noaction { get; set; }
}

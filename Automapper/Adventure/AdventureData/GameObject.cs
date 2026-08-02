namespace Adventure.AdventureData;

public class GameObject
{
    public List<string>? Words { get; set; }
    public string? Inventory { get; set; }
    // Can be a single scalar or a list in the YAML; normalize when loading.
    public List<string>? Locations { get; set; }
    public List<string>? States { get; set; }
    public List<string>? Descriptions { get; set; }
    public List<string>? Changes { get; set; }
    public List<string>? Sounds { get; set; }
    public List<string>? Texts { get; set; }
    public bool Treasure { get; set; }
    public bool Immovable { get; set; }
}

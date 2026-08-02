using YamlDotNet.Serialization;

namespace Adventure.AdventureData;

public class HintEntry
{
    public Hint Hint { get; set; } = new();
}

public class Hint
{
    public string Name { get; set; } = "";
    public int Number { get; set; }
    public int Turns { get; set; }
    public int Penalty { get; set; }
    public string Question { get; set; } = "";

    [YamlMember(Alias = "hint")]
    public string Text { get; set; } = "";
}

using Adventure.AdventureData;
using Dungeons_Of_Old_Format;
using Microsoft.Extensions.Configuration;
using YamlDotNet.Core;
using YamlDotNet.Core.Events;
using YamlDotNet.Serialization;
using YamlDotNet.Serialization.NamingConventions;
using Dungeons_Of_Old_Format.Domain;

internal class Program
{
    private static void Main(string[] args)
    {
        var config = new ConfigurationBuilder()
            .SetBasePath(AppContext.BaseDirectory)
            .AddJsonFile("appsettings.json", optional: false)
            .AddJsonFile("appsettings.Local.json", optional: true)
            .AddEnvironmentVariables()
            .Build();

        var adventureSource = config["AdventureSource"];
        if (string.IsNullOrWhiteSpace(adventureSource))
        {
            throw new InvalidOperationException(
                "Set AdventureSource in appsettings.Local.json (or the AdventureSource env var).");
        }

        Export(adventureSource);
    }

    private static void Export(string adventureSource)
    {
        var deserializer = new DeserializerBuilder()
            .WithNamingConvention(UnderscoredNamingConvention.Instance)
            .WithNodeTypeResolver(new IgnoreTagsNodeTypeResolver(),
                s => s.InsteadOf<YamlDotNet.Serialization.NodeTypeResolvers.PreventUnknownTagsNodeTypeResolver>())
            .WithTypeConverter(new ScalarOrListConverter())
            .Build();

        var adventureSourceString = File.ReadAllText(adventureSource);
        using var reader = new StringReader(adventureSourceString);
        var yamlParser = new YamlDotNet.Core.Parser(reader);

        yamlParser.Consume<StreamStart>();

        var root = deserializer.Deserialize<AdventureData>(yamlParser);

        var doof = new Doof();
        doof.Rooms.Add(
            new Dungeons_Of_Old_Format.Domain.Room
            {
                Id = "TheOneRoom",
                Descriptions = new Descriptions() { Description = "Its the One room" }
            });

        doof.WriteDoof("file.doof.json");

        Console.WriteLine("done.");
    }
}
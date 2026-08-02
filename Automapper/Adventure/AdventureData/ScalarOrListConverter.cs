using YamlDotNet.Core;
using YamlDotNet.Core.Events;
using YamlDotNet.Serialization;

namespace Adventure.AdventureData;

// Some YAML fields (e.g. object 'locations') are a single scalar or a list interchangeably.
public class ScalarOrListConverter : IYamlTypeConverter
{
    public bool Accepts(Type type) => type == typeof(List<string>);

    public object? ReadYaml(IParser parser, Type type, ObjectDeserializer rootDeserializer)
    {
        if (parser.Accept<SequenceStart>(out _))
        {
            var list = new List<string>();
            parser.Consume<SequenceStart>();
            while (!parser.TryConsume<SequenceEnd>(out _))
                list.Add((string)rootDeserializer(typeof(string))!);
            return list;
        }

        var scalar = parser.Consume<Scalar>();
        if (scalar.Value.Length == 0 || scalar.Value is "~" or "null")
            return null;
        return new List<string> { scalar.Value };
    }

    public void WriteYaml(IEmitter emitter, object? value, Type type, ObjectSerializer serializer) =>
        throw new NotSupportedException();
}

using YamlDotNet.Core.Events;
using YamlDotNet.Serialization;

namespace Adventure.AdventureData;

public class IgnoreTagsNodeTypeResolver : INodeTypeResolver
{
    public bool Resolve(NodeEvent? nodeEvent, ref Type currentType) => true;
}
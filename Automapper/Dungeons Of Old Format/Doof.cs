using Dungeons_Of_Old_Format.Domain;
using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Xml;

namespace Dungeons_Of_Old_Format
{
    public class Doof
    {
        public List<Room> Rooms { get; set; } = [];

        public void WriteDoof(string path)
        {
            JsonSerializerOptions options = new()
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
                DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
                WriteIndented = true,
            };

            string doofString = JsonSerializer.Serialize(this, options);
            File.WriteAllText(path, doofString);
        }
    }
}
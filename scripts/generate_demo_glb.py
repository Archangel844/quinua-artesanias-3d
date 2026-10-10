import json
import math
import struct
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1] / "public" / "media" / "models"


def make_glb(path: Path, color: tuple[float, float, float], top_scale: float = 1.0) -> None:
    segments = 32
    profile = [
        (0.58, 0.00),
        (0.78, 0.08),
        (0.90, 0.24),
        (0.82, 0.60),
        (0.68, 0.98),
        (0.58 * top_scale, 1.20),
    ]
    positions = []
    normals = []
    for ring, (radius, height) in enumerate(profile):
        previous_radius = profile[max(0, ring - 1)][0]
        next_radius = profile[min(len(profile) - 1, ring + 1)][0]
        slope = (next_radius - previous_radius) / max(0.01, 0.24)
        for segment in range(segments):
            angle = (segment / segments) * math.tau
            positions.extend((radius * math.cos(angle), height - 0.6, radius * math.sin(angle)))
            nx, ny, nz = math.cos(angle), -slope, math.sin(angle)
            length = math.sqrt(nx * nx + ny * ny + nz * nz)
            normals.extend((nx / length, ny / length, nz / length))

    indices = []
    for ring in range(len(profile) - 1):
        for segment in range(segments):
            a = ring * segments + segment
            b = ring * segments + (segment + 1) % segments
            c = (ring + 1) * segments + (segment + 1) % segments
            d = (ring + 1) * segments + segment
            indices.extend((a, b, d, b, c, d))

    position_bytes = struct.pack(f"<{len(positions)}f", *positions)
    normal_bytes = struct.pack(f"<{len(normals)}f", *normals)
    index_bytes = struct.pack(f"<{len(indices)}H", *indices)
    position_offset = 0
    normal_offset = len(position_bytes)
    index_offset = normal_offset + len(normal_bytes)
    binary = position_bytes + normal_bytes + index_bytes
    binary += b"\x00" * ((4 - len(binary) % 4) % 4)

    gltf = {
        "asset": {"version": "2.0", "generator": "Quinua 3D demo asset"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1}, "indices": 2, "material": 0}]}],
        "materials": [{"pbrMetallicRoughness": {"baseColorFactor": [*color, 1.0], "metallicFactor": 0.0, "roughnessFactor": 0.78}}],
        "buffers": [{"byteLength": len(binary)}],
        "bufferViews": [
            {"buffer": 0, "byteOffset": position_offset, "byteLength": len(position_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": normal_offset, "byteLength": len(normal_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": index_offset, "byteLength": len(index_bytes), "target": 34963},
        ],
        "accessors": [
            {"bufferView": 0, "componentType": 5126, "count": len(positions) // 3, "type": "VEC3", "min": [-0.9, -0.6, -0.9], "max": [0.9, 0.6, 0.9]},
            {"bufferView": 1, "componentType": 5126, "count": len(normals) // 3, "type": "VEC3"},
            {"bufferView": 2, "componentType": 5123, "count": len(indices), "type": "SCALAR", "min": [0], "max": [len(positions) // 3 - 1]},
        ],
    }
    json_chunk = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    json_chunk += b" " * ((4 - len(json_chunk) % 4) % 4)
    bin_chunk = binary
    total_length = 12 + 8 + len(json_chunk) + 8 + len(bin_chunk)
    header = struct.pack("<4sII", b"glTF", 2, total_length)
    content = header
    content += struct.pack("<I4s", len(json_chunk), b"JSON") + json_chunk
    content += struct.pack("<I4s", len(bin_chunk), b"BIN\x00") + bin_chunk
    path.write_bytes(content)


ROOT.mkdir(parents=True, exist_ok=True)
make_glb(ROOT / "vasija-andina.glb", (0.66, 0.25, 0.16), 1.0)
make_glb(ROOT / "torito-de-quinua.glb", (0.48, 0.19, 0.13), 0.92)
make_glb(ROOT / "iglesia-de-quinua.glb", (0.72, 0.36, 0.21), 0.84)

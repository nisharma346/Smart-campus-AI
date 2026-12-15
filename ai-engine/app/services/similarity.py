import torch
import torch.nn.functional as F


def calculate_similarity(embedding1, embedding2):
    if not embedding1 or not embedding2:
        raise ValueError("Embeddings cannot be empty")

    if len(embedding1) != len(embedding2):
        raise ValueError("Embedding dimensions must match")

    vector1 = torch.tensor(embedding1, dtype=torch.float32)
    vector2 = torch.tensor(embedding2, dtype=torch.float32)

    similarity = F.cosine_similarity(
        vector1.unsqueeze(0),
        vector2.unsqueeze(0)
    )

    return round(similarity.item() * 100, 2)

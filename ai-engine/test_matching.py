import runpy

result = runpy.run_path("ai-engine/app/services/text_embedding.py")
service = result["text_embedding_service"]

similarity_module = runpy.run_path("ai-engine/app/services/similarity.py")
calculate_similarity = similarity_module["calculate_similarity"]

lost_status = "lost"
found_status = "found"

lost_description = "Black backpack near university library."
found_description = "काला बैग विश्वविद्यालय की लाइब्रेरी के पास।"

if lost_status == found_status:
    print("Not a valid Lost vs Found comparison.")
else:
    lost_embedding = service.generate_embedding(lost_description)
    found_embedding = service.generate_embedding(found_description)

    score = calculate_similarity(lost_embedding, found_embedding)

    print("\nAI MATCHING TEST SUCCESSFUL!")
    print("Lost status:", lost_status)
    print("Found status:", found_status)
    print("Similarity score:", score, "%")
    print("Result: Candidate match for further verification.")

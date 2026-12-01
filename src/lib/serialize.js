export function serializeDoc(doc) {
  if (!doc) {
    return null;
  }

  const value = typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
  value.id = String(value._id || value.id);
  delete value._id;
  delete value.__v;

  if (value.categoryId) {
    value.categoryId = String(value.categoryId);
  }

  if (value.createdAt instanceof Date) {
    value.createdAt = value.createdAt.toISOString();
  }

  if (value.updatedAt instanceof Date) {
    value.updatedAt = value.updatedAt.toISOString();
  }

  return value;
}

export function serializeDocs(docs) {
  return (docs || []).map(serializeDoc);
}

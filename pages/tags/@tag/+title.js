export default function title(pageContext) {
  const tag = pageContext.data?.tag;
  return tag ? `${tag} | Tamaweb Blog` : 'Tamaweb Blog';
}
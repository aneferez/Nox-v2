export default function NoxIcon({ size = 28 }: { size?: number }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}nox-icon.jpg`}
      alt="NOX"
      style={{
        width: size,
        height: size,
        objectFit: "cover",
        borderRadius: "8px",
      }}
    />
  );
}

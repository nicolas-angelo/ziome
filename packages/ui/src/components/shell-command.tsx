export function ShellCommand({ command, className }: { command: string; className?: string }) {
  return (
    <code className={className}>
      {command.split(" ").map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-syntax={index === 0 ? "command" : word.startsWith("--") ? "option" : undefined}
        >
          {index > 0 && " "}{word}
        </span>
      ))}
    </code>
  );
}

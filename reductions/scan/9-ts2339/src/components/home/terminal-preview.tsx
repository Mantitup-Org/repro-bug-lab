import { motion } from "framer-motion";

import { scanOutput } from "@/data/terminal";
import { Container } from "@/components/ui/container";

/** The hero terminal types out a gallery scan as it comes into view. */
export function TerminalPreview() {
  return (
    <section>
      <Container>
        <motion.figure
        >
          <motion.pre
          >
            {scanOutput.map(({ text },) => { throw 0; })}
          </motion.pre>
        </motion.figure>
      </Container>
    </section>
  );
}

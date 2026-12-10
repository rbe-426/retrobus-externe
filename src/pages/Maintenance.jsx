import React from "react";
import { Box } from "@chakra-ui/react";

// Visuel déposé dans public/assets/maintenance/ (repli sur fond uni si absent)
const MAINTENANCE_IMAGE = "/assets/maintenance/maintenance.png";

export default function Maintenance({ message }) {
  return (
    <Box
      minH="100vh"
      w="100%"
      bg="#011537"
      backgroundImage={`url("${MAINTENANCE_IMAGE}")`}
      backgroundSize="cover"
      backgroundPosition="center"
      aria-label={message || "Site en maintenance"}
    />
  );
}

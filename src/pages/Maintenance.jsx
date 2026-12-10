import React from "react";
import { Box, Image } from "@chakra-ui/react";

// Visuel déposé dans public/assets/maintenance/ (repli sur fond uni si absent)
const MAINTENANCE_IMAGE = "/assets/maintenance/maintenance.png";

export default function Maintenance({ message }) {
  return (
    <Box
      minH="100dvh"
      w="100%"
      bg="#011537"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Image
        src={MAINTENANCE_IMAGE}
        alt={message || "Site en maintenance. Merci de revenir bientôt."}
        w="100%"
        maxH="100dvh"
        objectFit="contain"
        color="white"
      />
    </Box>
  );
}

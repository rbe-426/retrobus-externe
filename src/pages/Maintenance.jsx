import React from "react";
import { Box, Text, Heading, VStack } from "@chakra-ui/react";

// Visuel déposé dans public/assets/maintenance/ (repli sur fond uni si absent)
const MAINTENANCE_IMAGE = "/assets/maintenance/maintenance.png";

export default function Maintenance({ message }) {
  return (
    <Box
      minH="100vh"
      w="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="#011537"
      backgroundImage={`url("${MAINTENANCE_IMAGE}")`}
      backgroundSize="cover"
      backgroundPosition="center"
      px={6}
      textAlign="center"
    >
      <VStack
        spacing={4}
        bg="rgba(1, 21, 55, 0.75)"
        borderRadius="xl"
        px={{ base: 6, md: 12 }}
        py={{ base: 8, md: 10 }}
        maxW="640px"
      >
        <Heading as="h1" color="white" size="xl">
          Site en maintenance
        </Heading>
        <Text color="whiteAlpha.900" fontSize={{ base: "md", md: "lg" }}>
          {message || "Le site est actuellement en cours de mise à jour. Merci de revenir bientôt."}
        </Text>
      </VStack>
    </Box>
  );
}

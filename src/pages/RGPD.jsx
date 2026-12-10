import { Box, Container, Heading, Text, VStack } from "@chakra-ui/react";
import SEO from "../components/SEO";
import PrivacyPolicyContent from "../components/PrivacyPolicyContent";

export default function RGPD() {
  return (
    <>
      <SEO
        title="Politique RGPD & Confidentialité | RétroBus Essonne et URBEX"
        description="Politique de confidentialité de RétroBus Essonne et URBEX : données personnelles, conservation, droits RGPD et suppression du compte."
        keywords="RGPD, confidentialité, URBEX, protection données, cookies, données personnelles, droits utilisateurs"
        url="https://www.association-rbe.fr/rgpd"
      />
      <Container maxW="4xl" py={{ base: 6, md: 10 }} px={{ base: 4, md: 6 }}>
        <VStack className="page-header" spacing={3} mb={8} textAlign="center">
          <Heading as="h1" size="xl" className="page-title">Politique de Confidentialité & RGPD</Heading>
          <Text className="page-subtitle">Protection de vos données sur le site RétroBus Essonne et dans URBEX.</Text>
          <Text fontSize="sm" color="gray.600">
            Dernière mise à jour : <time dateTime="2026-12-10">10 décembre 2026</time>
          </Text>
        </VStack>
        <Box bg="white" borderWidth="1px" borderColor="gray.200" borderRadius="lg" p={{ base: 5, md: 8 }} shadow="sm">
          <PrivacyPolicyContent />
        </Box>
      </Container>
    </>
  );
}

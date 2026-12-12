import { Box, Button, Container, Flex, Heading, Icon, Image, SimpleGrid, Stack, Text, VStack } from '@chakra-ui/react';
import { FiArrowUpRight, FiBriefcase, FiMapPin, FiTool, FiTruck } from 'react-icons/fi';
import SEO from '../components/SEO';

const partnerGroups = [
  {
    title: 'Partenaires institutionnels',
    partners: [
      { name: 'Ville de Corbeil-Essonnes', domain: 'Collectivité territoriale', partnership: 'Partenaire institutionnel', actions: 'Accompagne les projets portés par l’association.', logo: '/assets/partners/page/corbeil_partenaire.webp', url: 'https://www.corbeil-essonnes.fr/' },
    ],
  },
  {
    title: 'Transport et mobilité',
    partners: [
      { name: 'Groupe Nedroma', domain: 'Transport et mobilité', partnership: 'Partenaire de RétroBus Essonne', actions: 'Projet de préservation du Citaro à travers sa filiale Cars Soeur.', logo: '/assets/partners/page/logo_nedroma_color_small-n-294w.png', url: 'https://www.nedroma.fr/' },
      { name: 'Cars Soeur', domain: 'Mobilité et transport de voyageurs', partnership: 'Partenaire de RétroBus Essonne', actions: 'Assistance et mise à disposition technique.', logo: '/assets/partners/page/cars soeur logo.png', url: 'https://www.cars-soeur.com/' },
    ],
  },
  {
    title: 'Entreprises et mécènes',
    partners: [
      { name: 'BNP Paribas', domain: 'Banque et services financiers', partnership: 'Partenaire de RétroBus Essonne', actions: 'Finances et compte bancaire.', logo: '/assets/partners/page/bnp_partenaire.png', url: 'https://mabanque.bnpparibas/' },
    ],
  },
  {
    title: 'Partenaires techniques',
    partners: [
      { name: 'Contrôle Plus', domain: 'Contrôle technique de véhicules', partnership: 'Partenaire technique', actions: 'Contrôles techniques.', logo: '/assets/partners/page/controleplus_partenaire.png', url: 'https://controleplus.fr/' },
    ],
  },
];

const impactProjects = [
  { icon: FiTruck, title: 'Préservation des véhicules', text: 'Les soutiens reçus contribuent à faire vivre les projets de conservation et de restauration du parc.' },
  { icon: FiMapPin, title: 'Événements et sorties', text: 'Ils accompagnent la rencontre entre le public, les véhicules historiques et leur territoire.' },
  { icon: FiTool, title: 'Transmission des savoir-faire', text: 'Ils renforcent une démarche associative tournée vers la mémoire des transports et les générations futures.' },
];

function PartnerCard({ partner }) {
  return (
    <Box
      bg="white"
      border="1px solid"
      borderColor="gray.200"
      borderRadius="md"
      overflow="hidden"
      transition="border-color 0.2s, box-shadow 0.2s"
      _hover={{ borderColor: 'var(--rbe-red)', boxShadow: 'sm' }}
    >
      <Flex direction={{ base: 'column', sm: 'row' }} minH={{ sm: '220px' }}>
        <Flex w={{ base: 'full', sm: '200px' }} minH={{ base: '130px', sm: 'auto' }} p={6} bg="gray.50" align="center" justify="center" borderBottom={{ base: '1px solid', sm: 'none' }} borderRight={{ base: 'none', sm: '1px solid' }} borderColor="gray.200" flexShrink={0}>
          <Image src={partner.logo} alt={partner.name} maxH="100px" maxW="190px" w="auto" objectFit="contain" />
        </Flex>
        <Box p={{ base: 5, md: 6 }} flex="1" minW={0}>
          <Heading as="h3" size="md">{partner.name}</Heading>
          <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={4} mt={5}>
            <Box>
              <Text color="var(--rbe-red)" fontSize="xs" fontWeight="700" textTransform="uppercase">Domaine</Text>
              <Text mt={1} color="gray.700" fontSize="sm">{partner.domain}</Text>
            </Box>
            <Box>
              <Text color="var(--rbe-red)" fontSize="xs" fontWeight="700" textTransform="uppercase">Partenariat</Text>
              <Text mt={1} color="gray.700" fontSize="sm">{partner.partnership}</Text>
            </Box>
            <Box>
              <Text color="var(--rbe-red)" fontSize="xs" fontWeight="700" textTransform="uppercase">Actions</Text>
              <Text mt={1} color="gray.700" fontSize="sm">{partner.actions}</Text>
            </Box>
          </SimpleGrid>
          <Button as="a" href={partner.url} target="_blank" rel="noopener noreferrer" mt={5}
            variant="outline" borderColor="var(--rbe-red)" color="var(--rbe-red)" _hover={{ bg: 'red.50' }}
            rightIcon={<FiArrowUpRight />} size="sm">
            Leur Site web
          </Button>
        </Box>
      </Flex>
    </Box>
  );
}

export default function Partners() {
  return (
    <>
      <SEO title="Nos partenaires | RétroBus Essonne" description="Découvrez les partenaires qui accompagnent RétroBus Essonne dans la préservation du patrimoine roulant." keywords="partenaires, mécénat, soutien, RétroBus Essonne, patrimoine, véhicules historiques" url="https://www.association-rbe.fr/partenaires" />

      <Container maxW="6xl" py={{ base: 6, md: 10 }}>
        <VStack className="page-header" spacing={4} mb={8} textAlign="center">
          <Heading as="h1" size="2xl" className="page-title">Nos partenaires</Heading>
          <Text className="page-subtitle">Celles et ceux qui font avancer RétroBus Essonne.</Text>
          <Text maxW="3xl" color="gray.700" lineHeight="tall">La préservation du patrimoine des transports est un projet collectif. Découvrez les entreprises, collectivités et acteurs qui accompagnent l’association dans ses projets.</Text>
        </VStack>

          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={{ base: 10, md: 14 }}>
            {[
              ['5', 'Partenaires'],
              ['4', 'Entreprises'],
              ['1', 'Collectivité'],
              ['1', 'Territoire'],
            ].map(([value, label]) => (
              <Box key={label} bg="white" borderWidth="1px" borderRadius="md" borderColor="gray.200" p={{ base: 5, md: 7 }} textAlign="center">
                <Text color="var(--rbe-red)" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="700">{value}</Text>
                <Text mt={1} color="gray.600" fontSize="sm">{label}</Text>
              </Box>
            ))}
          </SimpleGrid>

          <Stack spacing={{ base: 10, md: 14 }} mb={{ base: 10, md: 14 }}>
            {partnerGroups.map((group) => (
              <Box key={group.title}>
                <Flex align="center" gap={4} mb={6}>
                  <Heading as="h2" size="lg">{group.title}</Heading>
                </Flex>
                <Stack spacing={5}>
                  {group.partners.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}
                </Stack>
              </Box>
            ))}

            <Box borderTop="1px solid" borderColor="gray.200" pt={{ base: 10, md: 14 }}>
              <VStack align="start" spacing={4} maxW="3xl" mb={8}>
                <Text color="var(--rbe-red)" fontWeight="700" fontSize="sm" textTransform="uppercase">Des projets concrets</Text>
                <Heading as="h2" size="xl">Nos partenaires rendent ces projets possibles</Heading>
                <Text color="gray.700" lineHeight="tall">Leur présence renforce les moyens de l’association et accompagne la mise en valeur d’un patrimoine roulant vivant.</Text>
              </VStack>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                {impactProjects.map((project) => (
                  <Box key={project.title} bg="white" borderWidth="1px" borderRadius="md" borderColor="gray.200" p={{ base: 6, md: 8 }}>
                    <Icon as={project.icon} boxSize={6} color="var(--rbe-red)" />
                    <Heading as="h3" size="md" mt={4}>{project.title}</Heading>
                    <Text mt={2} color="gray.700" lineHeight="tall">{project.text}</Text>
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
          </Stack>

        <Box bg="gray.50" borderWidth="1px" borderColor="gray.200" borderRadius="md" p={{ base: 6, md: 8 }}>
            <Flex direction={{ base: 'column', lg: 'row' }} justify="space-between" align={{ base: 'start', lg: 'center' }} gap={7}>
              <Box maxW="2xl" minW={0}>
                <Text color="var(--rbe-red)" fontWeight="700" fontSize="sm" textTransform="uppercase">Rejoindre l’aventure</Text>
                <Heading as="h2" size="xl" mt={2}>Vous souhaitez devenir partenaire de RBE ?</Heading>
                <Text mt={3} color="gray.700" lineHeight="tall">Entreprise, collectivité, association ou professionnel : accompagnez la préservation du patrimoine des transports.</Text>
              </Box>
              <Button as="a" href="/contact" leftIcon={<FiBriefcase />} rightIcon={<FiArrowUpRight />}
                bg="var(--rbe-red)" color="white" _hover={{ bg: 'var(--rbe-accent)' }}
                flexShrink={0} whiteSpace="normal" h="auto" minH={12} py={3} maxW="full">Devenir partenaire de RBE</Button>
            </Flex>
        </Box>
      </Container>
    </>
  );
}
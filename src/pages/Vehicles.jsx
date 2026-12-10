import React, { useState, useEffect } from "react";
import SEO, { jsonLdSchemas } from "../components/SEO";
import {
  Container,
  Heading,
  Text,
  Box,
  Image,
  Flex,
  Button,
  Badge,
  Spinner,
  Alert,
  AlertIcon,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { API_BASE } from '../lib/api';
import { ENABLE_TEMPORARY_ANNIVERSARY_920 } from "../lib/featureFlags";

// Images par défaut pour les véhicules
const defaultImages = {
  "920": ["/assets/photos/p1-960.jpg"],
};

const ENABLE_ANNIVERSARY_920 = ENABLE_TEMPORARY_ANNIVERSARY_920;

function createLicensePlateImage(value) {
  const safeValue = String(value || '').replace(/[<>&"']/g, '');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="110" viewBox="0 0 520 110" role="img" aria-label="Immatriculation ${safeValue}">
      <rect x="2" y="2" width="516" height="106" rx="8" fill="#ffffff" stroke="#151515" stroke-width="3"/>
      <rect x="2" y="2" width="50" height="106" rx="5" fill="#003399"/>
      <path d="M48 2h1v106h-1z" fill="#000000" opacity="0.25"/>
      <g fill="#ffcc00" transform="translate(25 29)">
        <circle r="2.15" transform="rotate(0) translate(0 -14)"/><circle r="2.15" transform="rotate(30) translate(0 -14)"/>
        <circle r="2.15" transform="rotate(60) translate(0 -14)"/><circle r="2.15" transform="rotate(90) translate(0 -14)"/>
        <circle r="2.15" transform="rotate(120) translate(0 -14)"/><circle r="2.15" transform="rotate(150) translate(0 -14)"/>
        <circle r="2.15" transform="rotate(180) translate(0 -14)"/><circle r="2.15" transform="rotate(210) translate(0 -14)"/>
        <circle r="2.15" transform="rotate(240) translate(0 -14)"/><circle r="2.15" transform="rotate(270) translate(0 -14)"/>
        <circle r="2.15" transform="rotate(300) translate(0 -14)"/><circle r="2.15" transform="rotate(330) translate(0 -14)"/>
      </g>
      <text x="25" y="88" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" fill="#ffffff">F</text>
      <rect x="472" y="2" width="46" height="106" rx="6" fill="#003399"/>
      <path d="M471 2h1v106h-1z" fill="#000000" opacity="0.25"/>
      <text x="495" y="44" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" fill="#ffffff">FR</text>
      <text x="495" y="78" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#ffffff">91</text>
      <text x="260" y="76" text-anchor="middle" font-family="'Montserrat', sans-serif" font-size="60" font-weight="700" letter-spacing="0.2" textLength="380" lengthAdjust="spacingAndGlyphs" fill="#111111">${safeValue}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function LicensePlatePreview({ value }) {
  const is920 = String(value || '').replace(/\s+/g, '-').toUpperCase() === 'FG-920-RE';
  return (
    <Image
      src={is920 ? "/assets/branding/immat_920.png" : createLicensePlateImage(value)}
      alt={`Plaque d'immatriculation ${value}`}
      htmlWidth={is920 ? 235 : 520}
      htmlHeight={is920 ? 50 : 110}
      maxW={{ base: "155px", sm: "180px" }}
      h="auto"
      borderRadius="5px"
      boxShadow="xs"
      loading="lazy"
      decoding="async"
    />
  );
}

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const CACHE_KEY = "rbe:public:vehicles";
  const CACHE_TTL_MS = 10 * 60 * 1000;

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    // Affichage immédiat depuis cache pour limiter le temps de perception
    try {
      const cachedRaw = sessionStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.timestamp && Array.isArray(cached?.data)) {
          const isFresh = Date.now() - cached.timestamp < CACHE_TTL_MS;
          if (isFresh && cached.data.length > 0) {
            setVehicles(cached.data);
            setLoading(false);
          }
        }
      }
    } catch {
      // ignore cache errors
    }

    try {
      if (vehicles.length === 0) {
        setLoading(true);
      }
      const response = await fetch(`${API_BASE}/public/vehicles`);
      if (!response.ok) {
        throw new Error('Impossible de charger les véhicules');
      }
      const data = await response.json();
      setVehicles(data);

      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ timestamp: Date.now(), data })
        );
      } catch {
        // ignore cache write errors
      }
    } catch (err) {
      console.error('Erreur chargement véhicules:', err);
      setError(err.message);
      // fallback statique
      setVehicles([
        {
          parc: "920",
          immat: "FG-920-RE",
          modele: "Mercedes-Benz Citaro",
          type: "Bus",
          etat: "Préservé",
          miseEnCirculation: "2001-07-01"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxW="6xl" py={{ base: 6, md: 10 }} textAlign="center">
        <Spinner size="xl" />
        <Text mt={4}>Chargement des véhicules...</Text>
      </Container>
    );
  }

  return (
    <>
      <SEO 
        title="Notre Flotte de Véhicules Historiques - RétroBus Essonne"
        description="Découvrez notre collection unique de bus et autocars historiques : Mercedes Citaro, véhicules RATP vintage et autres pièces du patrimoine automobile français. Histoire, caractéristiques techniques et photos de chaque véhicule."
        keywords="flotte véhicules, bus historiques, autocars collection, Mercedes Citaro, RATP vintage, véhicules anciens, patrimoine transport, collection bus, véhicules restaurés"
        url="https://www.association-rbe.fr/parc"
        image="/assets/920_pres.jpg"
        jsonLd={jsonLdSchemas.itemList([], "Collection de véhicules historiques RétroBus Essonne")}
      />

      <Container maxW="6xl" py={{ base: 6, md: 10 }}>
        <VStack className="page-header" spacing={4} mb={8} textAlign="center">
          <Heading as="h1" size="2xl" className="page-title">
            Nos Véhicules
          </Heading>
          <Text className="page-subtitle">
            Découvrez notre collection et l’histoire des transports franciliens.
          </Text>
        </VStack>

        {error && (
          <Alert status="warning" mb={6}>
            <AlertIcon />
            Données en mode hors ligne. {error}
          </Alert>
        )}

        <VStack spacing={6} align="stretch">
          {vehicles.map((vehicle) => (
            <Flex
              key={vehicle.parc}
              direction={{ base: "column", md: "row" }}
              gap={{ base: 4, md: 8 }}
              p={{ base: 4, md: 6 }}
              borderRadius="2xl"
              overflow="hidden"
              position="relative"
              bg="linear-gradient(135deg, #7d0530 0%, #9f063a 54%, #5b0326 100%)"
              color="white"
              boxShadow="0 0 30px rgba(220, 38, 38, 0.4), 0 0 60px rgba(220, 38, 38, 0.2)"
              _before={{
                content: '""',
                position: "absolute",
                inset: 0,
                borderRadius: "2xl",
                padding: "2px",
                background: "linear-gradient(135deg, var(--rbe-red), #000000, var(--rbe-red))",
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
                pointerEvents: "none"
              }}
              _hover={{ transform: "translateY(-2px)" }}
              transition="all 0.2s"
            >
              <Box position="relative" flexShrink={0} w={{ base: "100%", md: "40%" }} h={{ base: "200px", md: "220px" }} borderRadius="lg" overflow="hidden" boxShadow="md">
                <Image
                  src={vehicle.thumbnailImage || defaultImages[vehicle.parc]?.[0] || "/assets/photos/p1-960.jpg"}
                  alt={vehicle.modele}
                  htmlWidth={960}
                  htmlHeight={640}
                  objectFit="cover"
                  position="absolute"
                  inset={0}
                  w="100%"
                  h="100%"
                  loading="lazy"
                  decoding="async"
                />
                {ENABLE_ANNIVERSARY_920 && vehicle.parc === "920" && (
                  <Badge
                    position="absolute"
                    top={2}
                    right={2}
                    bg="gold"
                    color="black"
                    fontSize="sm"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontWeight="bold"
                    boxShadow="lg"
                  >
                    🎉 25 ANS
                  </Badge>
                )}
              </Box>

              <Box flex={1} minW={0} display="flex" flexDirection="column" justifyContent="center" position="relative" zIndex={1} gap={3}>
                <Heading as="h2" size={{ base: "md", md: "lg" }} lineHeight="1.2">
                  {vehicle.marque && !vehicle.modele?.toLowerCase().includes(vehicle.marque.toLowerCase())
                    ? `${vehicle.marque} ${vehicle.modele}`
                    : vehicle.modele}
                </Heading>

                <Flex wrap="wrap" gap={2}>
                  {[
                    ["Parc", vehicle.parc],
                    ["État", vehicle.etat],
                    vehicle.miseEnCirculation && ["Mise en circulation", new Date(vehicle.miseEnCirculation).getFullYear()],
                  ].filter(Boolean).map(([label, value]) => (
                    <Flex key={label} align="center" gap={1} bg="whiteAlpha.200" borderRadius="full" px={3} py={1} fontSize="sm">
                      <Text as="span" color="whiteAlpha.700">{label}</Text>
                      <Text as="span" fontWeight="700">{value}</Text>
                    </Flex>
                  ))}
                </Flex>

                <Flex wrap="wrap" align="center" justify="space-between" gap={3} mt={1}>
                  {vehicle.immat ? (
                    <Box transform="scale(0.8)" transformOrigin="left center">
                      <LicensePlatePreview value={vehicle.immat} />
                    </Box>
                  ) : (
                    <Text color="whiteAlpha.800" fontSize="sm">Immatriculation non renseignée</Text>
                  )}
                  <Link to={`/vehicles/${vehicle.parc}`}>
                    <Button bg="white" color="#7d0530" _hover={{ bg: "whiteAlpha.900" }} size="sm" rightIcon={<FiArrowRight />}>
                      Voir les détails
                    </Button>
                  </Link>
                </Flex>

                {vehicle.synced_from === 'intranet' && (
                  <Text fontSize="xs" color="green.200" mt={2}>
                    🔄 Synchronisé depuis l'intranet
                  </Text>
                )}
              </Box>
            </Flex>
          ))}
        </VStack>

        {vehicles.length === 0 && !loading && (
          <Text textAlign="center" color="gray.500" py={8}>
            Aucun véhicule disponible pour le moment.
          </Text>
        )}
      </Container>
    </>
  );
}

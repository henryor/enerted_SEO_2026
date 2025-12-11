import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Home, TrendingUp, Target, Users, Zap, Calendar, DollarSign, BarChart3 } from 'lucide-react';

const PresentationApp = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slides = [
    // Slide 0: Portada
    {
      id: 'portada',
      title: 'Plan Estratégico SEO 2026',
      component: () => (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-900 to-blue-700 text-white">
          <div className="text-center space-y-8 max-w-5xl px-8">
            <div className="space-y-4">
              <h1 className="text-7xl font-bold mb-4">Plan SEO 2026</h1>
              <div className="h-1 w-32 bg-blue-300 mx-auto"></div>
            </div>
            <h2 className="text-4xl font-light">ENERTED Ingeniería</h2>
            <div className="bg-blue-800 bg-opacity-50 p-6 rounded-lg mt-8 mb-8">
              <p className="text-xl text-blue-100 leading-relaxed">
                Diseño, integración y mantenimiento de sistemas eléctricos de baja y media tensión, 
                redes de telecomunicaciones industriales, automatización de procesos con PLC/SCADA 
                y soluciones de eficiencia energética y energías renovables
              </p>
            </div>
            <p className="text-2xl text-blue-200 mt-8">Estrategia digital para posicionamiento en mercado industrial colombiano</p>
            <p className="text-xl text-blue-300 mt-12">Diciembre 2025</p>
            <div className="mt-16 pt-8 border-t border-blue-600">
              <p className="text-sm text-blue-300">Desarrollado por <span className="font-semibold text-blue-200">Henry Ortegon</span></p>
              <p className="text-xs text-blue-400 mt-1">Web Administration & SEO Strategy</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 1: Executive Summary
    {
      id: 'executive-summary',
      title: 'Executive Summary',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-12">Resumen Ejecutivo</h1>
          
          <div className="grid grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-600">
              <div className="text-4xl font-bold text-blue-900 mb-2">USD 15.36B</div>
              <div className="text-gray-700">Mercado LATAM Automatización</div>
              <div className="text-sm text-gray-600 mt-2">Crecimiento anual: 9.5% (2024-2033)</div>
              <a href="https://www.imarcgroup.com/latin-america-factory-automation-and-industrial-controls-market" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline mt-1 block">Fuente: IMARC Group</a>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-600">
              <div className="text-4xl font-bold text-blue-900 mb-2">+54% anual</div>
              <div className="text-gray-700">Energía Solar Industrial</div>
              <div className="text-sm text-gray-600 mt-2">Proyección Colombia 2030</div>
              <a href="https://www.eltiempo.com/economia/sectores/colombia-salto-del-2-al-13-en-capacidad-para-generar-energia-solar-y-eolica" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline mt-1 block">Fuente: El Tiempo</a>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-600">
              <div className="text-4xl font-bold text-gray-900 mb-2">Dic 2025</div>
              <div className="text-gray-700">Deadline RETIE</div>
              <div className="text-sm text-gray-600 mt-2">Oportunidad crítica</div>
              <a href="https://www.icontec.org/claves-del-retie-retilap-2024/" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline mt-1 block">Fuente: ICONTEC</a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Oportunidad de Mercado</h3>
                <p className="text-gray-700">70% de MiPymes industriales sin transformación digital avanzada. Segmento desatendido por grandes integradores que priorizan multinacionales.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ventaja Competitiva</h3>
                <p className="text-gray-700">Integración completa de servicios industriales: Sistemas eléctricos baja/media tensión + Redes telecomunicaciones industriales + PLC/SCADA + RETIE + Eficiencia energética. Solución integral vs competidores especializados.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Meta SEO 2026</h3>
                <p className="text-gray-700">2,000 sesiones orgánicas/mes, 15-40 leads calificados mensuales, posicionamiento Top 3 en keywords estratégicas.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 2: CORE del Negocio - NUEVO
    {
      id: 'core-negocio',
      title: 'Servicios ENERTED',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-12">Servicios Integrales ENERTED</h1>
          
          <div className="bg-blue-50 p-8 rounded-lg border-2 border-blue-600 mb-12">
            <p className="text-2xl text-gray-800 leading-relaxed text-center">
              <strong>Diseño, integración y mantenimiento</strong> de sistemas eléctricos de baja y media tensión, 
              redes de telecomunicaciones industriales, automatización de procesos con PLC/SCADA 
              y soluciones de eficiencia energética y energías renovables
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-orange-600">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">1</div>
                <h3 className="text-xl font-bold text-gray-900">Sistemas Eléctricos Industriales</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Diseño e instalación baja y media tensión</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Subestaciones eléctricas industriales</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Tableros de control y distribución</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Certificación RETIE 2024</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-orange-600">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">2</div>
                <h3 className="text-xl font-bold text-gray-900">Automatización PLC/SCADA</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Programación y configuración PLC</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Sistemas SCADA de supervisión</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Integración sistemas control procesos</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>HMI y visualización industrial</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-600">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">3</div>
                <h3 className="text-xl font-bold text-gray-900">Telecomunicaciones Industriales</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Redes Profinet y EtherNet/IP</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Redes industriales fibra óptica</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Comunicación dispositivos campo</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Integración sistemas IT/OT</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-orange-600">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl">4</div>
                <h3 className="text-xl font-bold text-gray-900">Eficiencia Energética</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Auditorías energéticas ISO 50001</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Diseño sistemas energía solar FV</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Optimización consumo energético</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Incentivos tributarios FNCER</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-gray-600 col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white font-bold text-xl">5</div>
                <h3 className="text-xl font-bold text-gray-900">Mantenimiento Integral</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-gray-600 mt-1">•</span>
                    <span>Mantenimiento preventivo sistemas eléctricos</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-gray-600 mt-1">•</span>
                    <span>Mantenimiento correctivo 24/7</span>
                  </li>
                </ul>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-gray-600 mt-1">•</span>
                    <span>Actualización y modernización equipos</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-gray-600 mt-1">•</span>
                    <span>Soporte técnico especializado</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 p-6 rounded-lg border border-gray-300 mt-8">
            <h4 className="font-semibold text-gray-900 mb-3 text-center text-xl">🎯 Diferenciador Clave</h4>
            <p className="text-center text-gray-800 text-lg">
              <strong>Solución integral llave en mano</strong> - Desde el diseño hasta el mantenimiento, 
              un solo proveedor para todas las necesidades eléctricas, automatización y eficiencia energética industrial
            </p>
          </div>
        </div>
      )
    },

    // Slide 3: Análisis de Mercado (ACTUALIZADA)
    {
      id: 'mercado',
      title: 'Análisis de Mercado',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-8">Panorama del Mercado Colombiano</h1>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Datos Clave del Sector</h3>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-blue-900">10,000+</div>
                  <div className="text-gray-700">Establecimientos manufactureros</div>
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-blue-900">71%</div>
                  <div className="text-gray-700">Empresas iniciando transformación digital 2024</div>
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-3xl font-bold text-blue-900">1.74M</div>
                  <div className="text-gray-700">Empresas activas Colombia (2024)</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Competencia Principal</h3>
              
              <div className="space-y-3">
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="font-semibold text-gray-900">TECPI</div>
                  <div className="text-sm text-gray-600">15+ años, Siemens/Schneider partners, Oil&Gas especializado</div>
                  <a href="https://www.tecpi.com.co/" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">tecpi.com.co</a>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="font-semibold text-gray-900">SIER Group</div>
                  <div className="text-sm text-gray-600">Cobertura nacional, RETIE/ISO50001, energías renovables</div>
                  <a href="https://siergroup.com/" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">siergroup.com</a>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="font-semibold text-gray-900">ELICO Group</div>
                  <div className="text-sm text-gray-600">43+ años, Oil&Gas, enfoque Medellín</div>
                  <a href="https://elicogrp.com" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">elicogrp.com</a>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="font-semibold text-gray-900">Santana Ingeniería</div>
                  <div className="text-sm text-gray-600">20+ años, subestaciones, RETIE, energía solar FV</div>
                  <a href="https://santanaingenieria.com/" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">santanaingenieria.com</a>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="font-semibold text-gray-900">Promaing</div>
                  <div className="text-sm text-gray-600">Ingeniería eléctrica, automatización, eficiencia energética</div>
                  <a href="https://promaing.com/" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">promaing.com</a>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                  <div className="font-semibold text-gray-900">Colsein</div>
                  <div className="text-sm text-gray-600">37 años, cobertura nacional, web ejemplar</div>
                  <a href="https://colsein.com.co/" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">colsein.com.co</a>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <div className="font-semibold text-blue-900">Gap Identificado</div>
                  <div className="text-sm text-gray-700">MiPymes industriales desatendidas + contenido educativo técnico especializado</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Inversión Gubernamental 2024</h4>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="font-bold text-2xl text-blue-900">$4B COP</div>
                <div className="text-gray-700">MinTIC - Conectividad Digital</div>
                <a href="https://www.mintic.gov.co" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">Fuente: MinTIC</a>
              </div>
              <div>
                <div className="font-bold text-2xl text-blue-900">$2B COP</div>
                <div className="text-gray-700">Colombia PotencIA Digital</div>
                <a href="https://www.mintic.gov.co" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">Fuente: MinTIC</a>
              </div>
              <div>
                <div className="font-bold text-2xl text-blue-900">$7.8B COP</div>
                <div className="text-gray-700">CONPES Reindustrialización</div>
                <a href="https://www.dnp.gov.co" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline">Fuente: DNP</a>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: RETIE - La Oportunidad
    {
      id: 'retie',
      title: 'Oportunidad RETIE',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">RETIE 2024: Oportunidad Empresarial</h1>
          
          <div className="bg-gray-100 border-l-4 border-gray-600 p-6 rounded-lg mb-8">
            <div className="flex items-center space-x-4">
              <div className="text-5xl font-bold text-gray-900">31 DIC 2025</div>
              <div>
                <div className="text-xl font-semibold text-gray-900">Deadline Final RETIE Empresarial</div>
                <div className="text-gray-700">Fin validez certificados RETIE 2013 - Plantas industriales deben actualizar</div>
                <a href="https://camacol.co/actualidad/publicaciones/revista-urbana/102/sostenibilidad/nuevas-directrices-del-reglamento" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline mt-1 block">Fuente: Camacol</a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Cambios Principales para Industrias</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Tableros Eléctricos Industriales</div>
                    <div className="text-sm text-gray-600">Nuevas especificaciones técnicas y certificación obligatoria</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Subestaciones Eléctricas</div>
                    <div className="text-sm text-gray-600">Actualización normativa para instalaciones industriales</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Sistemas de Generación Distribuida</div>
                    <div className="text-sm text-gray-600">Certificación inversores y baterías para plantas industriales</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Protección y Seguridad Industrial</div>
                    <div className="text-sm text-gray-600">Sistemas DPS y protección atmosférica mejorada</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Keywords RETIE</h3>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">RETIE certificación</div>
                  <div className="text-blue-600 font-bold">800-1,500/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '90%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold">Intención: TRANSACCIONAL</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">certificación RETIE empresas Colombia</div>
                  <div className="text-blue-600 font-bold">50-150/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '70%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold">Long-tail, ALTA CONVERSIÓN</div>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300 mt-6">
                <div className="font-semibold text-gray-900 mb-2">⚡ Acción Inmediata</div>
                <div className="text-sm text-gray-700">Crear contenido RETIE 2024 especializado para plantas industriales en Q1 2026 para capturar demanda de certificaciones empresariales</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 5: Eficiencia Energética - La Oportunidad
    {
      id: 'eficiencia-energetica',
      title: 'Oportunidad Eficiencia Energética',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">Eficiencia Energética: Oportunidad Industrial</h1>
          
          <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-lg mb-8">
            <div className="flex items-center space-x-4">
              <div className="text-5xl font-bold text-green-700">+54%</div>
              <div>
                <div className="text-xl font-semibold text-gray-900">Crecimiento Anual Energía Solar Industrial</div>
                <div className="text-gray-700">Proyección Colombia 2025-2030 - Sector industrial liderando adopción</div>
                <a href="https://www.upme.gov.co" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline mt-1 block">Fuente: UPME</a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Oportunidades para Industrias</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Auditorías Energéticas ISO 50001</div>
                    <div className="text-sm text-gray-600">Certificación internacional gestión energética plantas industriales</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Incentivos Tributarios FNCER</div>
                    <div className="text-sm text-gray-600">Exención IVA equipos, exclusión renta 5 años, depreciación acelerada</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Energía Solar FV Industrial</div>
                    <div className="text-sm text-gray-600">Reducción 30-60% costos operativos energía en plantas manufactureras</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Mantenimiento Preventivo Sistemas</div>
                    <div className="text-sm text-gray-600">Optimización consumo y prolongación vida útil equipos eléctricos</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Keywords Eficiencia Energética</h3>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">energía solar industrial Colombia</div>
                  <div className="text-green-600 font-bold">400-800/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{width: '85%'}}></div>
                </div>
                <div className="text-xs text-green-700 font-semibold">Intención: COMERCIAL ALTA</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">ahorro energético plantas industriales</div>
                  <div className="text-green-600 font-bold">200-400/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{width: '75%'}}></div>
                </div>
                <div className="text-xs text-green-700 font-semibold">Long-tail, PROBLEMA/SOLUCIÓN</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">ISO 50001 certificación Colombia</div>
                  <div className="text-green-600 font-bold">100-250/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600" style={{width: '65%'}}></div>
                </div>
                <div className="text-xs text-green-700 font-semibold">TÉCNICA, decisores C-level</div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-300 mt-6">
                <div className="font-semibold text-gray-900 mb-2">💡 Acción Inmediata</div>
                <div className="text-sm text-gray-700">Crear calculadora ROI solar industrial + casos éxito ahorro energético en Q1-Q2 2026 para capturar empresas buscando reducción costos operativos</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 6: Automatización PLC/SCADA - La Oportunidad
    {
      id: 'automatizacion-plc-scada',
      title: 'Oportunidad Automatización',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">Automatización PLC/SCADA: Oportunidad Industria 4.0</h1>
          
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg mb-8">
            <div className="flex items-center space-x-4">
              <div className="text-5xl font-bold text-blue-700">$15.36B</div>
              <div>
                <div className="text-xl font-semibold text-gray-900">Mercado Automatización Industrial LATAM</div>
                <div className="text-gray-700">Crecimiento anual 9.5% - Colombia modernizando sectores manufactura, alimentos, hidrocarburos</div>
                <a href="https://www.marketsandmarkets.com" target="_blank" rel="noopener" className="text-xs text-blue-600 hover:underline mt-1 block">Fuente: Markets & Markets</a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Soluciones Industria 4.0</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Sistemas PLC/SCADA Integrados</div>
                    <div className="text-sm text-gray-600">Automatización procesos productivos con supervisión en tiempo real</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Redes Telecomunicaciones Industriales</div>
                    <div className="text-sm text-gray-600">Profinet, EtherNet/IP, fibra óptica - comunicación OT/IT plantas</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Integración Control + Energía Renovable</div>
                    <div className="text-sm text-gray-600">Automatización gestión energética solar FV en plantas industriales</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mt-1"></div>
                  <div>
                    <div className="font-semibold text-gray-900">HMI y Monitoreo Remoto</div>
                    <div className="text-sm text-gray-600">Interfaces operador y supervisión remota procesos 24/7</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">Keywords Automatización</h3>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">automatización industrial Colombia</div>
                  <div className="text-blue-600 font-bold">600-1,200/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '88%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold">Intención: INVESTIGACIÓN + COMERCIAL</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">PLC vs SCADA diferencias</div>
                  <div className="text-blue-600 font-bold">300-600/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '80%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold">EDUCATIVA, ingenieros investigando</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-gray-900">redes industriales Profinet EtherNet/IP</div>
                  <div className="text-blue-600 font-bold">80-200/mes</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '60%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold">TÉCNICA especializada, alta calidad</div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-300 mt-6">
                <div className="font-semibold text-gray-900 mb-2">🤖 Acción Inmediata</div>
                <div className="text-sm text-gray-700">Crear guías técnicas PLC/SCADA + casos éxito automatización por sector industrial en Q2-Q3 2026 para posicionar expertise Industria 4.0</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 7: Estrategia - 3 Pilares (Resumen integrado)
    {
      id: 'estrategia',
      title: 'Estrategia SEO',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-4">Estrategia SEO 2026: 3 Pilares Prioritarios</h1>
          <p className="text-xl text-gray-600 mb-8">Contenido estratégico para máximo impacto Q1-Q4 2026</p>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-gray-50 p-8 rounded-xl border-2 border-gray-400">
              <div className="text-4xl font-bold text-gray-900 mb-4">01</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sistemas Eléctricos & RETIE</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Guías RETIE 2024 sistemas baja/media tensión</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Diseño e instalación subestaciones industriales</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Certificación tableros eléctricos plantas</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Mantenimiento preventivo sistemas eléctricos</div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-300">
                <div className="text-sm font-semibold text-gray-900">Prioridad: MÁXIMA</div>
                <div className="text-xs text-gray-600 mt-1">Q1-Q2 2026</div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl border-2 border-gray-400">
              <div className="text-4xl font-bold text-gray-900 mb-4">02</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Eficiencia & Mantenimiento</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Mantenimiento preventivo sistemas eléctricos industriales</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Auditorías energéticas ISO 50001 plantas</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Casos ahorro energético con energía solar industrial</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>ROI sistemas renovables + incentivos FNCER</div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-300">
                <div className="text-sm font-semibold text-gray-900">Crecimiento: +54% anual</div>
                <div className="text-xs text-gray-600 mt-1">Sostenibilidad + ahorro</div>
              </div>
            </div>

            <div className="bg-blue-50 p-8 rounded-xl border-2 border-blue-600">
              <div className="text-4xl font-bold text-blue-900 mb-4">03</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Automatización PLC/SCADA</h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Guías técnicas PLC vs SCADA para plantas</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Redes telecomunicaciones industriales (Profinet, EtherNet/IP)</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Integración sistemas control + energía renovable</div>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="text-blue-600 mt-1">▸</div>
                  <div>Casos éxito automatización por sector</div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-blue-300">
                <div className="text-sm font-semibold text-blue-900">Mercado: $15.36B</div>
                <div className="text-xs text-blue-700 mt-1">LATAM automatización</div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h4 className="font-bold text-gray-900 mb-3 text-lg">📅 Calendario Editorial</h4>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600">4-8</div>
                  <div className="text-sm text-gray-600">Posts/mes</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">1-2</div>
                  <div className="text-sm text-gray-600">Casos éxito/mes</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">1</div>
                  <div className="text-sm text-gray-600">Whitepaper/trim</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">1</div>
                  <div className="text-sm text-gray-600">Webinar/mes</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-400">
              <h4 className="font-bold text-gray-900 mb-3 text-lg">🔧 Otros Servicios ENERTED</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                Los demás servicios de ENERTED (telecomunicaciones industriales específicas, mantenimiento correctivo 24/7, 
                modernización de equipos) se mantienen activos y con soporte continuo. Los <strong>3 pilares son la prioridad 
                estratégica de contenido SEO Q1-Q4 2026</strong> por su mayor potencial de tráfico orgánico calificado y ROI inmediato.
              </p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 8: Keywords Estratégicas
    {
      id: 'keywords',
      title: 'Keywords Estratégicas',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-8">Keywords de Alto Impacto</h1>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Alto Volumen + Alta Intención</h3>
              
              <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-900">RETIE certificación</span>
                  <span className="text-blue-600 font-bold">800-1,500</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '95%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold mt-1">TRANSACCIONAL</div>
              </div>

              <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-900">industria 4.0 Colombia</span>
                  <span className="text-blue-600 font-bold">500-1,200</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '80%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold mt-1">COMERCIAL</div>
              </div>

              <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-900">energías renovables empresas</span>
                  <span className="text-blue-600 font-bold">600-1,500</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '85%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold mt-1">COMERCIAL</div>
              </div>

              <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-900">automatización industrial Colombia</span>
                  <span className="text-blue-600 font-bold">300-800</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{width: '65%'}}></div>
                </div>
                <div className="text-xs text-blue-700 font-semibold mt-1">PRIORITARIA</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Long-Tail Alta Conversión</h3>
              
              <div className="space-y-3">
                <div className="bg-gray-100 border-l-4 border-blue-600 p-4 rounded">
                  <div className="font-semibold text-gray-900 text-sm">empresa automatización industrial Bogotá</div>
                  <div className="flex justify-between mt-2 text-xs">
                    <span className="text-gray-600">30-90/mes</span>
                    <span className="text-blue-700 font-bold">CONVERSIÓN MUY ALTA</span>
                  </div>
                </div>

                <div className="bg-gray-100 border-l-4 border-blue-600 p-4 rounded">
                  <div className="font-semibold text-gray-900 text-sm">certificación RETIE empresas Colombia</div>
                  <div className="flex justify-between mt-2 text-xs">
                    <span className="text-gray-600">50-150/mes</span>
                    <span className="text-blue-700 font-bold">CONVERSIÓN MUY ALTA</span>
                  </div>
                </div>

                <div className="bg-gray-100 border-l-4 border-blue-600 p-4 rounded">
                  <div className="font-semibold text-gray-900 text-sm">cotización tablero eléctrico industrial</div>
                  <div className="flex justify-between mt-2 text-xs">
                    <span className="text-gray-600">20-50/mes</span>
                    <span className="text-blue-700 font-bold">CONVERSIÓN MUY ALTA</span>
                  </div>
                </div>

                <div className="bg-gray-100 border-l-4 border-gray-400 p-4 rounded">
                  <div className="font-semibold text-gray-900 text-sm">programación PLC Colombia precio</div>
                  <div className="flex justify-between mt-2 text-xs">
                    <span className="text-gray-600">20-50/mes</span>
                    <span className="text-gray-700 font-bold">CONVERSIÓN ALTA</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg border border-gray-300 mt-6">
                <h4 className="font-semibold text-gray-900 mb-2">🚀 Keywords Emergentes 2026</h4>
                <div className="text-sm space-y-2 text-gray-700">
                  <div>• Gemelos digitales industria Colombia ↑</div>
                  <div>• Mantenimiento predictivo IA ↑↑</div>
                  <div>• RETIE energía solar ↑↑</div>
                  <div>• Auditoría energética industrial ↑</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 9: Plan de Acción & Timeline
    {
      id: 'timeline',
      title: 'Plan de Acción',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-8">Roadmap de Implementación 2026</h1>
          
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-blue-900">Q1 2026 - Fundamentos</h3>
                <span className="text-sm text-blue-700 font-semibold">ENE - MAR</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Auditoría técnica SEO completa</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Optimización on-page (meta tags, headers)</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Velocidad web & Core Web Vitals</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Estructura sitio optimizada</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Serie contenido RETIE 2024 (8-12 posts)</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Landing pages por sector</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-6 rounded-lg border-l-4 border-gray-600">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Q2 2026 - Contenido & Autoridad</h3>
                <span className="text-sm text-gray-700 font-semibold">ABR - JUN</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Blog técnico 16-24 posts (Ind 4.0 + Renovables)</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ 3-6 Casos de estudio con métricas</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ 1 Whitepaper descargable</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Link building estratégico (ANDI, ACIEM)</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Presencia LinkedIn orgánica</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Webinars mensuales (3 total)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-400">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Q3-Q4 2026 - Escala & Conversión</h3>
                <span className="text-sm text-gray-600 font-semibold">JUL - DIC</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Contenido continuo 32-48 posts</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Optimización conversión (CRO)</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ A/B testing landing pages</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Expansión keywords emergentes</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Social selling orgánico</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="text-gray-800">✓ Análisis ROI y ajustes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-900 text-white p-6 rounded-lg mt-8">
            <div className="text-center">
              <div className="text-sm font-semibold mb-2">TIMELINE DE RESULTADOS</div>
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="font-bold text-xl">1-3 meses</div>
                  <div className="text-blue-200">Mejoras técnicas</div>
                </div>
                <div>
                  <div className="font-bold text-xl">3-6 meses</div>
                  <div className="text-blue-200">Visibilidad creciente</div>
                </div>
                <div>
                  <div className="font-bold text-xl">6-12 meses</div>
                  <div className="text-blue-200">Tráfico estable</div>
                </div>
                <div>
                  <div className="font-bold text-xl">12+ meses</div>
                  <div className="text-blue-200">Autoridad consolidada</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 10: Métricas & ROI (Solo tráfico y contactos, sin proyecciones dinero)
    {
      id: 'metricas',
      title: 'Métricas & Proyecciones',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">Proyecciones de Crecimiento 2026</h1>
          <p className="text-xl text-gray-600 mb-10">Basado en situación actual y estrategia SEO</p>
          
          {/* SITUACIÓN ACTUAL */}
          <div className="bg-white border-2 border-gray-800 rounded-lg p-8 mb-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-300">Situación Actual (Octubre - Noviembre 2025)</h3>
            <div className="grid grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-gray-600 text-sm mb-2">Visitas orgánicas/mes</div>
                <div className="text-4xl font-bold text-gray-900">931</div>
                <div className="text-xs text-gray-500 mt-2">Últimos 28 días</div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 text-sm mb-2">Impresiones Google</div>
                <div className="text-4xl font-bold text-gray-900">81,400</div>
                <div className="text-xs text-gray-500 mt-2">Apariciones en búsquedas</div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 text-sm mb-2">Posición promedio</div>
                <div className="text-4xl font-bold text-gray-900">8.8</div>
                <div className="text-xs text-gray-500 mt-2">En resultados Google</div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 text-sm mb-2">Tasa de clics (CTR)</div>
                <div className="text-4xl font-bold text-gray-900">1.1%</div>
                <div className="text-xs text-gray-500 mt-2">De impresiones a visitas</div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">Fuente: Google Search Console - Verificable en cualquier momento</p>
            </div>
          </div>

          {/* PROYECCIONES 2026 */}
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Proyecciones Diciembre 2026</h3>
          
          <div className="grid grid-cols-2 gap-8">
            {/* ESCENARIO CONSERVADOR */}
            <div className="border-2 border-gray-400 rounded-lg p-8 bg-white">
              <div className="text-center mb-6 pb-4 border-b-2 border-gray-300">
                <h4 className="text-xl font-bold text-gray-900">Escenario Conservador</h4>
                <p className="text-sm text-gray-600 mt-2">Crecimiento moderado +30%</p>
              </div>
              
              <div className="space-y-5">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700">Visitas orgánicas/mes</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-2xl">1,200</div>
                    <div className="text-xs text-gray-500">+269 vs actual</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700">Tasa conversión estimada</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-2xl">1.5%</div>
                    <div className="text-xs text-gray-500">Industria B2B típica</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700">Contactos calificados/mes</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-2xl">18</div>
                    <div className="text-xs text-gray-500">1,200 × 1.5%</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-700 font-semibold">Contactos año 2026</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-3xl">216</div>
                    <div className="text-xs text-gray-500">18 × 12 meses</div>
                  </div>
                </div>
              </div>
            </div>

            {/* ESCENARIO OPTIMISTA */}
            <div className="border-2 border-gray-800 rounded-lg p-8 bg-gray-50">
              <div className="text-center mb-6 pb-4 border-b-2 border-gray-700">
                <h4 className="text-xl font-bold text-gray-900">Escenario Optimista</h4>
                <p className="text-sm text-gray-600 mt-2">Alcanzamos meta +115%</p>
              </div>
              
              <div className="space-y-5">
                <div className="flex justify-between items-center py-3 border-b border-gray-300">
                  <span className="text-gray-700">Visitas orgánicas/mes</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-2xl">2,000</div>
                    <div className="text-xs text-gray-500">+1,069 vs actual</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-300">
                  <span className="text-gray-700">Tasa conversión estimada</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-2xl">2.5%</div>
                    <div className="text-xs text-gray-500">Con optimización formularios</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-gray-300">
                  <span className="text-gray-700">Contactos calificados/mes</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-2xl">50</div>
                    <div className="text-xs text-gray-500">2,000 × 2.5%</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-700 font-semibold">Contactos año 2026</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-3xl">600</div>
                    <div className="text-xs text-gray-500">50 × 12 meses</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* NOTA METODOLOGÍA */}
          <div className="bg-gray-100 p-5 rounded border border-gray-300 mt-8">
            <p className="text-xs text-gray-600 leading-relaxed">
              <strong>Metodología:</strong> Datos actuales verificables en Google Search Console (931 visitas/mes, 81,400 impresiones en últimos 28 días, posición promedio 8.8). 
              Tasas de conversión basadas en promedios industria B2B: 1.5-2.5% de visitantes dejan contacto. 
              Escenario conservador asume crecimiento 30% (+269 visitas). Escenario optimista asume alcanzar meta 2,000 visitas/mes (+115% crecimiento).
            </p>
          </div>
        </div>
      )
    },

    // Slide 11: Conclusiones
    {
      id: 'conclusiones',
      title: 'Conclusiones',
      component: () => (
        <div className="p-16 space-y-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-12">Conclusiones Clave</h1>
          
          <div className="space-y-6">
            <div className="bg-gray-100 p-8 rounded-xl border-l-4 border-gray-600">
              <div className="flex items-start space-x-4">
                <div className="text-4xl font-bold text-gray-900">01</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Ventana de Oportunidad Única</h3>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    El <strong>deadline RETIE diciembre 2025</strong> genera demanda urgente inmediata. Keywords con 
                    800-1,500 búsquedas/mes y alta conversión. Acción prioritaria Q1 2026 para capturar mercado.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-gray-400">
              <div className="flex items-start space-x-4">
                <div className="text-4xl font-bold text-gray-900">02</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Eficiencia Energética = Ahorro Industrial</h3>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    <strong>+54% crecimiento anual en energía solar</strong> hasta 2030 con incentivos tributarios vigentes. 
                    Integración ENERTED de automatización + eficiencia energética = reducción de costos operativos para empresas industriales.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-8 rounded-xl border-l-4 border-blue-600">
              <div className="flex items-start space-x-4">
                <div className="text-4xl font-bold text-blue-900">03</div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">MiPymes Industriales = Oportunidad</h3>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    <strong>70% de MiPymes industriales sin transformación digital</strong> avanzada. Multinacionales enfocan 
                    grandes cuentas. ENERTED puede dominar segmento medio industrial con presencia digital fuerte y contenido especializado.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-900 text-white p-8 rounded-xl mt-12">
            <h3 className="text-3xl font-bold mb-6 text-center">Próximos Pasos</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-6xl mb-4">1</div>
                <div className="font-semibold text-xl mb-3">Aprobación Estrategia SEO 2026</div>
                <div className="text-sm text-blue-200">Validación del plan y objetivos propuestos</div>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">2</div>
                <div className="font-semibold text-xl mb-3">Aclaración de Detalles</div>
                <div className="text-sm text-blue-200">Resolución de dudas y ajustes finales</div>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">3</div>
                <div className="font-semibold text-xl mb-3">Iniciar</div>
                <div className="text-sm text-blue-200">Implementación inmediata Q1 2026</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 12: Gracias
    {
      id: 'gracias',
      title: 'Gracias',
      component: () => (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-900 to-blue-700 text-white">
          <div className="text-center space-y-8 max-w-3xl px-8">
            <h1 className="text-7xl font-bold mb-8">Gracias</h1>
            <div className="h-1 w-32 bg-blue-300 mx-auto mb-12"></div>
            <p className="text-3xl font-light text-blue-100">
              ¿Preguntas o comentarios?
            </p>
            <div className="mt-16 text-xl text-blue-200">
              <p>ENERTED Ingeniería</p>
              <p className="mt-2">Plan SEO 2026</p>
            </div>
            <div className="mt-12 pt-8 border-t border-blue-600">
              <p className="text-sm text-blue-300">Desarrollado por <span className="font-semibold text-blue-200">Henry Ortegon</span></p>
              <p className="text-xs text-blue-400 mt-1">Web Administration & SEO Strategy</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1);
      } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Navigation Bar */}
      <div className="bg-blue-900 text-white px-6 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold">Plan SEO 2026 - ENERTED</h2>
          <span className="text-blue-200 text-sm">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="p-2 rounded hover:bg-blue-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setCurrentSlide(0)}
            className="p-2 rounded hover:bg-blue-800 transition-colors"
            title="Ir al inicio"
          >
            <Home className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === slides.length - 1}
            className="p-2 rounded hover:bg-blue-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <div className="h-6 w-px bg-blue-700 mx-2"></div>
          
          <button
            onClick={toggleFullscreen}
            className="px-4 py-2 bg-blue-800 rounded hover:bg-blue-700 transition-colors text-sm"
          >
            {isFullscreen ? 'Salir Pantalla Completa' : 'Pantalla Completa (F)'}
          </button>
        </div>
      </div>

      {/* Slide Content */}
      <div className="flex-1 overflow-auto bg-white">
        <CurrentSlideComponent />
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-gray-200">
        <div 
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        ></div>
      </div>

      {/* Keyboard Hints & Credits */}
      <div className="bg-gray-100 px-6 py-2 text-xs text-gray-600 flex justify-between items-center">
        <div className="flex space-x-6">
          <span>← → Navegar</span>
          <span>F Pantalla completa</span>
          <span>🏠 Inicio</span>
        </div>
        <div className="text-gray-500">
          Desarrollado por <span className="font-semibold text-gray-700">Henry Ortegon</span> • Web & SEO ENERTED
        </div>
      </div>
    </div>
  );
};

export default PresentationApp;

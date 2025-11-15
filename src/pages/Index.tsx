import { Thermometer, Droplets, Flame, Wind } from "lucide-react";
import { SensorCard } from "@/components/SensorCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useSensorData } from "@/hooks/useSensorData";
import { Skeleton } from "@/components/ui/skeleton";

const Index = () => {
  const { data, isLoading, isGasAlert, isFlameAlert, isTemperatureAlert } = useSensorData();

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-bg">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-bg">
      <Header />

      <main className="container mx-auto px-4 py-12" id="sensors">
        {/* Alert Banner */}
        {(isFlameAlert || isGasAlert) && (
          <div className="mb-8 p-4 rounded-2xl bg-gradient-alert text-destructive-foreground shadow-alert animate-pulse-alert">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h3 className="font-bold text-lg">Critical Alert Detected!</h3>
                <p className="text-sm opacity-90">
                  {isFlameAlert && "Flame detected! "}
                  {isGasAlert && "Gas levels above safe threshold! "}
                  Please check the environment immediately.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
          <SensorCard
            title="Temperature"
            value={data.temperature}
            unit="°C"
            icon={Thermometer}
            isAlert={isTemperatureAlert}
            lastUpdated={formatTimestamp(data.timestamp)}
          />

          <SensorCard
            title="Humidity"
            value={data.humidity}
            unit="%"
            icon={Droplets}
            isSuccess={data.humidity >= 40 && data.humidity <= 60}
            lastUpdated={formatTimestamp(data.timestamp)}
          />

          <SensorCard
            title="Flame Detection"
            value={data.flame ? "DETECTED" : "Safe"}
            unit=""
            icon={Flame}
            isAlert={data.flame}
            isSuccess={!data.flame}
            lastUpdated={formatTimestamp(data.timestamp)}
          />

          <SensorCard
            title="Gas Level"
            value={data.gas}
            unit="ppm"
            icon={Wind}
            isAlert={isGasAlert}
            isSuccess={!isGasAlert}
            lastUpdated={formatTimestamp(data.timestamp)}
          />
        </div>

        {/* About Section */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-card backdrop-blur-md border-2 border-border shadow-card" id="about">
          <h2 className="text-3xl font-bold mb-4 text-foreground">About This System</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            This IoT-based environment monitoring system provides real-time data from multiple sensors
            to ensure a safe and comfortable environment. The dashboard displays critical metrics including
            temperature, humidity, flame detection, and gas levels.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-background/50">
              <h3 className="font-semibold text-foreground mb-2">🌡️ Temperature Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Tracks ambient temperature. Alerts when exceeding 32°C.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-background/50">
              <h3 className="font-semibold text-foreground mb-2">💧 Humidity Control</h3>
              <p className="text-sm text-muted-foreground">
                Monitors moisture levels. Optimal range: 40-60%.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-background/50">
              <h3 className="font-semibold text-foreground mb-2">🔥 Flame Detection</h3>
              <p className="text-sm text-muted-foreground">
                Instant fire detection for immediate safety response.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-background/50">
              <h3 className="font-semibold text-foreground mb-2">💨 Gas Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Detects harmful gases. Alert threshold: 400 ppm.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-card backdrop-blur-md border-2 border-border shadow-card" id="contact">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Get in Touch</h2>
          <p className="text-muted-foreground leading-relaxed">
            For technical support, system integration, or inquiries about this IoT monitoring solution,
            please reach out to our team. We're here to help you create safer, smarter environments.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="mailto:support@iot-monitoring.com"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform shadow-md"
            >
              📧 Email Support
            </a>
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-medium hover:scale-105 transition-transform shadow-md"
            >
              📱 Contact Us
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

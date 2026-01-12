import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import React from "react";

type Props = {};

const SaaSIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            style={{
              stopColor: "#1E3A8A",
              stopOpacity: 1,
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: "#F97316",
              stopOpacity: 1,
            }}
          />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={3} result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <rect
        x={40}
        y={50}
        width={120}
        height={90}
        rx={8}
        fill="white"
        stroke="url(#mainGradient)"
        strokeWidth={2}
      />
      <rect
        x={40}
        y={50}
        width={120}
        height={20}
        rx={8}
        fill="url(#mainGradient)"
        fillOpacity={0.1}
      />
      <circle cx={50} cy={60} r={3} fill="#F97316" />
      <circle cx={60} cy={60} r={3} fill="#FB923C" />
      <rect x={55} y={80} width={30} height={8} rx={2} fill="#CBD5E1" />
      <rect x={55} y={95} width={50} height={8} rx={2} fill="#E2E8F0" />
      <rect x={55} y={110} width={40} height={8} rx={2} fill="#E2E8F0" />
      <g transform="rotate(-15, 140, 110)">
        <path
          d="M135 40 L145 40 L145 140 L135 140 Z"
          fill="url(#mainGradient)"
        />
        <path d="M135 140 L140 155 L145 140 Z" fill="#1E3A8A" />
        <rect
          x={137}
          y={45}
          width={2}
          height={80}
          fill="white"
          fillOpacity={0.2}
        />
      </g>
      <circle cx={165} cy={70} r={6} fill="#F97316" filter="url(#glow)" />
      <circle cx={175} cy={110} r={4} fill="#1E3A8A" />
      <path
        d="M145 70 Q165 70 165 70"
        stroke="#F97316"
        strokeWidth={1.5}
        strokeDasharray={4}
        fill="none"
      />
      <path
        d="M145 110 Q175 110 175 110"
        stroke="#1E3A8A"
        strokeWidth={1.5}
        strokeDasharray={4}
        fill="none"
      />
    </svg>
  );
};

const CustomSoftwareEngineeringIcon = (
  props: React.SVGProps<SVGSVGElement>,
) => {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="engGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            style={{
              stopColor: "#1E3A8A",
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: "#F97316",
            }}
          />
        </linearGradient>
      </defs>
      <path
        d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z"
        fill="none"
        stroke="#1E3A8A"
        strokeWidth={1}
        opacity={0.3}
      />
      <path d="M12 6l5.2 3v6l-5.2 3-5.2-3V9L12 6z" fill="url(#engGrad)" />
      <path
        d="M12 2v4M12 18v4M3.34 7l3.46 2M17.2 15l3.46 2M3.34 17l3.46-2M17.2 9l3.46-2"
        stroke="#1E3A8A"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <circle cx={12} cy={12} r={2} fill="white" fillOpacity={0.3} />
      <circle cx={20.66} cy={7} r={1.5} fill="#F97316" />
      <circle cx={3.34} cy={17} r={1.5} fill="#1E3A8A" />
    </svg>
  );
};

const GlobalDeliveryExcellenceIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="globalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            style={{
              stopColor: "#F97316",
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: "#1E3A8A",
            }}
          />
        </linearGradient>
      </defs>
      <circle
        cx={12}
        cy={12}
        r={7}
        fill="none"
        stroke="#1E3A8A"
        strokeWidth={1.5}
      />
      <ellipse
        cx={12}
        cy={12}
        rx={3}
        ry={7}
        fill="none"
        stroke="#1E3A8A"
        strokeWidth={1}
        opacity={0.5}
      />
      <line
        x1={5}
        y1={12}
        x2={19}
        y2={12}
        stroke="#1E3A8A"
        strokeWidth={1}
        opacity={0.5}
      />
      <path
        d="M2 12c0-5.52 4.48-10 10-10 3.31 0 6.24 1.61 8.06 4.09"
        fill="none"
        stroke="url(#globalGrad)"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={20} cy={7} r={2.5} fill="#F97316" />
      <circle cx={4} cy={17} r={1.5} fill="#1E3A8A" />
      <circle cx={12} cy={21} r={1.5} fill="#1E3A8A" />
      <path
        d="M19 4l1 3-3 1"
        fill="none"
        stroke="#F97316"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const DetailsSection = (props: Props) => {
  const details = [
    {
      id: "saas-ecosystems",
      title: "SaaS Ecosystems: Collaborating to Out-Innovate",
      moto: "Launch Faster. Scale Smarter.",
      svg: SaaSIcon,
      description: (
        <>
          In the fast-evolving SaaS landscape powered by Web 2.0 technologies,
          we specialize in utility-based delivery that shortens lifecycles and
          fuels innovation. Our SaaS solutions enable clients to{" "}
          <span className="font-semibold text-orange-500">
            launch products faster
          </span>
          , deliver unparalleled customer experiences, and leverage{" "}
          <span className="font-semibold text-blue-500">
            modern technology stacks
          </span>
          . By building collaborative ecosystems with visionary partners,
          organizations capitalize on market opportunities while enhancing
          engineering lifecycles for sustained growth and competitiveness.
        </>
      ),
    },
    {
      id: "custom-software-engineering",
      title: "Custom Software Engineering",
      moto: "Build Innovative. Deliver Rapidly.",
      svg: CustomSoftwareEngineeringIcon,
      description: (
        <>
          As a leading offshore partner for global software engineering
          companies, we provide high-impact custom development services backed
          by investments in infrastructure and revolutionary engagement models.
          Our cutting-edge product engineering ensures{" "}
          <span className="font-semibold text-blue-500">
            seamless integration
          </span>
          ,{" "}
          <span className="font-semibold text-orange-500">
            rapid deployment
          </span>
          , and tailored solutions that drive efficiency. Clients benefit from
          enhanced product lifecycles, superior performance, and the ability to
          out-innovate competitors through bespoke software designed for
          real-world demands.
        </>
      ),
    },
    {
      id: "global-delivery-excellence",
      title: "Global Delivery Excellence",
      moto: "Partner Offshore. Innovate Worldwide.",
      svg: GlobalDeliveryExcellenceIcon,
      description: (
        <>
          Our global delivery model combines on-site business transformation
          consulting with near- and offshore technical expertise to deliver
          ideal systems integration at{" "}
          <span className="font-semibold text-blue-500">optimal costs</span>. We{" "}
          <span className="font-semibold text-orange-500">
            accelerate implementations
          </span>{" "}
          via centers of excellence, reduce risks in worldwide deployments, and
          bring deep industry knowledge across sectors. With creative commercial
          models and outcome-based contracts, we handle end-to-end lifecycle
          management, enterprise integrations, and knowledge
          consulting—empowering clients to scale reliably and stay ahead.
        </>
      ),
    },
  ];
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex gap-3">
        {details.map((detail) => {
          const Svg = detail.svg;
          return (
            <Card key={detail.id} className="w-full border-none bg-transparent">
              {typeof Svg === "function" && <Svg className="size-32" />}
              <CardContent className="flex flex-col gap-4">
                <CardTitle className="text-2xl font-bold text-white">
                  {detail.title}
                </CardTitle>
                <CardDescription className="text-lg font-bold text-stone-400 italic">
                  {detail.moto}
                </CardDescription>
                <CardDescription>{detail.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default DetailsSection;

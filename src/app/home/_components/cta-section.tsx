import { Button } from "@/components/ui/button";
import SectionHeader from "../../_components/section-header";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CTASection() {
  return (
    <section id="contact" className="container mx-auto px-3 pb-20 md:pb-32">
      <div className="flex flex-col gap-4 rounded-md bg-[#161616] p-4 md:p-9">
        <SectionHeader
          className="mb-10 max-w-xl"
          title="Stop Bleeding Margins."
          description="Get your custom roadmap to reduce costs and scale your workforce today."
          textClassName="max-w-[420px] mx-auto"
        />
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 rounded-md bg-[#0c0c0c] px-4 py-6 text-stone-50 md:px-35 md:py-18">
          <div className="flex w-full max-w-sm flex-col items-center gap-5 md:flex-row">
            <div className="grid w-full max-w-sm items-center gap-3">
              <Label htmlFor="goal">Goal</Label>
              <Select>
                <SelectTrigger className="w-full md:w-[169px]">
                  <SelectValue
                    placeholder="Select a goal"
                    defaultValue="reduce-costs"
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Goals</SelectLabel>
                    <SelectItem value="reduce-costs">Reduce Costs</SelectItem>
                    <SelectItem value="scale-team-fast">
                      Scale Team Fast
                    </SelectItem>
                    <SelectItem value="improve-quality">
                      Improve Quality
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="grid w-full max-w-sm items-center gap-3">
              <Label htmlFor="email">Company Size</Label>
              <Select>
                <SelectTrigger className="w-full md:w-[169px]">
                  <SelectValue
                    placeholder="Select a company size"
                    defaultValue="1-50"
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Company Size</SelectLabel>
                    <SelectItem value="1-50">1-50</SelectItem>
                    <SelectItem value="51-100">50-500</SelectItem>
                    <SelectItem value="500+">500+</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid w-full max-w-sm items-center gap-3">
            <Label htmlFor="email">Company email</Label>
            <Input type="email" id="email" placeholder="name@company.com" />
          </div>
          <Button className="mt-4 flex items-center justify-center self-center rounded-sm bg-[#F63A22] px-2.5 py-3 text-base text-white hover:bg-[#B91C1C]">
            Build My Efficiency Roadmap
          </Button>
        </div>
      </div>
    </section>
  );
}

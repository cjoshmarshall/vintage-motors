"use client";

import { useEffect } from "react";
import Masthead from "@/components/Footer";

export default function TermsCond() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <div className="relative my-12.5 mx-auto min-h-[60%] w-[75%] shadow-[0_1px_4px_rgba(0,0,0,0.6)] px-4 pb-2 rounded box-border">
        <div className="p-2.5 text-center">
          <h2 className="mt-5 p-2.5 border-b-2 border-black">
            Terms & Condition
          </h2>
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Payment process</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          Rental charges can be paid online or offline after the rental period.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Delay</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          A fee of Rs.100 along with 2X of the rental charges per hour will be
          charged for vehicle being returned after the grace period of 30 mins.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Documents</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          Members should have a valid Two-wheeler driving license which has to
          be uploaded along with Aadhar card or Passport as a proof.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Original Driving license is to be deposited before picking up the
          vehicle and the same Will be returned once the vehicle is dropped.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Use of Vehicle</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          These motorcycles we rent are large, heavyweight, very powerful and
          not appropriate for beginner or inexperienced riders.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          The lessee should have a valid driving license, be at least 18 years
          old and must always wear a helmet while riding.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Only the lessee is permitted to drive the vehicle.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Lessee is responsible for his insurance; Lessor will not be
          responsible for any accidental expenses of Rider.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          The lessee shall use the bike entirely at his/her own risk and agrees
          that lessor will not accept any responsibility or be held accountable
          for any loss, injury or death as a result of, or leading from the hire
          of any of the vehicles.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          The bike shall be returned back to lessor in the same condition in
          which it was handed over to lessee.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          In case the vehicle returned is found excessively dirty/muddy, the
          lessee will have to bear the charge of washing not exceeding 200
          Rupees.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Rental package does not include Fuel, Toll, road side assistance and
          Taxes.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Lessee is responsible for any traffic violations incurred due to your
          use of a rented vehicle. Lessor is not liable for any costs from any
          such violation.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          You must report such violations to a Lessor's Representative as soon
          as possible.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          All our bikes have GPS tracking devices; we recommend that you follow
          speed guidelines - our team gets automated updates on the bikes that
          exceed speed limits.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Only the lessee is permitted to drive the vehicle.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Prohibited Uses</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          The use of a Lessor's vehicle under the following conditions is
          prohibited:
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Our motorcycles cannot be used for rallies and rally surcharges or any
          format of professional or amateur competitions and media usage.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          By any person who is under the influence of (i) alcohol or (ii) any
          drug or medication under the effects of which the operation of a
          vehicle is prohibited or not recommended.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          In carrying out of any crime or any other illegal activity.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Delivery process</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          Lessee has to be present to pick up the bike.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Though we do quality checks at our end before delivery, lessee is
          expected to see if there are any damages and report the same to
          representative of lessor and photos shall be captured of the same.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          One signed copy of the contract is to be kept by each party.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Handover process</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          Lessee has to inform us 2 hrs in advance before the end of the Period.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          The drop-off location will be the same as the pick-up location.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Damage policy</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          The Lessee agrees to pay for any damage to, loss of, or any theft
          (disappearance) of parts of bike, regardless of cause or fault. Item
          damaged beyond repair will be paid for at its Market Price.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          The representative shall check the bike and its parts in order to
          ascertain any damage to items. Damage shall be defined as follows:
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Any damage which existed prior to the handover of the Motorbike and
          was agreed between the lessee and lessor will not be chargeable to the
          Lessee.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Tear in seat cover will result in charge towards replacement of seat
          cover. Opening up a stitched joint will not be chargeable.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Any variation showing damages, if ascertained as not caused by normal
          wear and tear, would be charged and would have to be borne by the
          Lessee.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          In case of an accident or collision, the rider members are accountable
          to pay a standard amount towards the accident insurance not exceeding
          Rs. 15,000(which may vary depending on the severity of the damage).
          The members are bound to pay for the repairs incurred due to damages
          caused by the collision/accident.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Any charges exceeding Rs. 15,000 will be claimed from the insurance.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          The above point is not valid for bikes exceeding 200cc. In such cases
          the actual repair amount must be borne by the rides/user. The
          insurance will only be claimed if the loss is exceeding 25% of the
          bike value.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          In the event of a collision, either due to the fault of the rider
          himself or due to any other unavoidable instance, the costs involved
          in towing or confiscation of RB bikes are to be borne by the members
          alone
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Inactive hours during the repair period shall be charged to the rider
          member at 50% of the per day rental amount
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Fuel Policy</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          Fuel is client's responsibility. We will be giving you sufficient fuel
          to reach the nearest fuel pump.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Maintenance</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          The customer is liable for checking engine oils during a trip and
          maintaining the vehicle while on road. Any mechanical failures should
          be reported immediately. Customers may be held responsible in case of
          a mechanical failure resulting due to negligence of the normal
          maintenance while on the trip.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Over speeding</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          The bikes have to be ridden within permissible limits. The speed limit
          for each vehicle is different which will be specified at the time of
          booking. You have to be under the speed limit specified by the company
          or the speed limit specified by the governing authority, whichever is
          lesser.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Cap on riding km</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          The rider agrees to adhere to the km cap limit of Royal Brothers. The
          Bikes have a km limit of 240km per day basis and the scooters have a
          km limit of 120 km per day basis.
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Process to Rent Helmet</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          Helmets will be charged @ 20/day.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          If the helmet is damaged or lost, a charge of Rs. 900 will be levied
          since these are branded helmets which will be provided to you.
        </div>
        <div className="text-[14.5px] leading-5.5 px-1">
          Only one helmet will be provided per person, any extras will be
          charged at Rs. 20 per 24 hours
        </div>

        <h4 className="text-[17px] py-2 px-1 pt-4">Use of Information</h4>
        <div className="text-[14.5px] leading-5.5 px-1">
          The users first name and booking details may be used for showing
          booking popups to other users on our homepage. No other personally
          identifiable information will be shown. Please read the Privacy Policy
          for more details regarding use of information.
        </div>

        <div className="my-5 mx-auto text-[15px] leading-5.5 px-1">
          BY AGREEING TO THIS RELEASE, THE RIDER CERTIFIES THAT HE/SHE HAS READ
          THIS RELEASE AND FULLY UNDERSTAND IT AND NOT RELYING ON ANY STATEMENTS
          OR REPRESNTATIONS OF ANY OF THE RELEASED PARTIES, AND HAVE BEEN GIVEN
          THE OPPORTUNITY AND SUFFICIENT TIME TO READ AND ASK QUESTIONS
          REGARDING THIS RELEASE.
        </div>
      </div>
      <Masthead />
    </div>
  );
}
